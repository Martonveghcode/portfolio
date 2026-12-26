using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.Reflection;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows;
using System.Windows.Automation;
using System.Windows.Controls;
using System.Windows.Controls.Primitives;
using System.Windows.Input;
using System.Windows.Markup;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using Microsoft.Win32;
using Json = System.Collections.Generic.Dictionary<string, object>;

public class PortfolioEditor
{
    static readonly string[] Accounts = { "active", "passive" };
    static readonly string[] Fields = { "accountValue", "dailyChange", "dailyReturnPct", "annualReturnPct",
                                      "cash", "longBuys", "longSells", "shortSells", "shortCovers" };
    static readonly string[] Labels = { "Account value ($)", "Daily change ($)", "Daily return (%)", "Annual return (%)",
                                       "Cash ($)", "Long buys", "Long sells", "Short sells", "Short covers" };
    static readonly CultureInfo US = CultureInfo.GetCultureInfo("en-US");
    readonly TextBox[,] inputs = new TextBox[2, Fields.Length];
    readonly Window window;
    readonly Button publish, reload;
    readonly TextBlock status;
    readonly List<string> changes = new List<string>();
    bool busy;
    Json original, draft;

    [STAThread]
    public static void Main()
    {
        var app = new Application();
        app.Run(new PortfolioEditor().window);
    }

    T Find<T>(string name) { return (T)window.FindName(name); }

    public PortfolioEditor()
    {
        using (var stream = Assembly.GetExecutingAssembly().GetManifestResourceStream("Portfolio.xaml"))
            window = (Window)XamlReader.Load(stream);
        window.Height = Math.Min(window.Height, SystemParameters.WorkArea.Height);
        publish = Find<Button>("Publish");
        reload = Find<Button>("Reload");
        status = Find<TextBlock>("Status");
        for (int i = 0; i < Fields.Length; i++)
        {
            var row = new UniformGrid { Rows = 1 };
            row.Children.Add(new TextBlock { Text = Labels[i], VerticalAlignment = VerticalAlignment.Center });
            for (int a = 0; a < 2; a++)
            {
                var box = inputs[a, i] = new TextBox { MaxLength = 24, TabIndex = a * Fields.Length + i };
                AutomationProperties.SetName(box, Accounts[a] + " " + Labels[i]);
                box.TextChanged += delegate { if (!busy) Refresh(); };
                box.GotKeyboardFocus += delegate { box.SelectAll(); };
                row.Children.Add(box);
            }
            Find<StackPanel>(i < 5 ? "Performance" : "Executions").Children.Add(row);
        }
        Find<Button>("Site").Click += delegate { Process.Start("https://marton.top/projects/#paper-portfolios"); };
        Find<Button>("Reference").Click += delegate { ShowReference(null); };
        window.PreviewKeyDown += (sender, e) => {
            if (e.Key == Key.V && Keyboard.Modifiers == ModifierKeys.Control && Clipboard.ContainsImage())
            {
                e.Handled = true;
                ShowReference(Clipboard.GetImage());
            }
        };
        reload.Click += async delegate { if (CanDiscard()) await Sync(false); };
        publish.Click += async delegate {
            if (draft != null && Confirm("Publish these changes to marton.top?\n\n" + string.Join("\n", changes)
                    + "\n\nBoth portfolios will use the current time.")) await Sync(true);
        };
        window.Loaded += async delegate { await Sync(false); };
        window.Closing += (sender, e) => { e.Cancel = busy || !CanDiscard(); };
    }

    bool Confirm(string message)
    {
        return MessageBox.Show(window, message, "Portfolio Updater", MessageBoxButton.YesNo,
            MessageBoxImage.Question, MessageBoxResult.No) == MessageBoxResult.Yes;
    }

    bool CanDiscard() { return changes.Count == 0 || Confirm("Discard your unpublished edits?"); }

    // The local publisher validates, backs up and verifies the entire snapshot.
    static async Task<Json> InvokePublisher(string action, Json input)
    {
        var json = new JavaScriptSerializer();
        var info = new ProcessStartInfo("node.exe", "scripts/portfolios.mjs " + action) {
            WorkingDirectory = Path.GetDirectoryName(Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location)),
            UseShellExecute = false, CreateNoWindow = true,
            RedirectStandardInput = true, RedirectStandardOutput = true, RedirectStandardError = true
        };
        using (var proc = Process.Start(info))
        {
            var errors = proc.StandardError.ReadToEndAsync();
            var output = proc.StandardOutput.ReadToEndAsync();
            using (var writer = proc.StandardInput)
                if (input != null) writer.Write(json.Serialize(input));
            await Task.Run(() => proc.WaitForExit());
            if (proc.ExitCode != 0) throw new Exception((await errors).Trim());
            return json.Deserialize<Json>(await output);
        }
    }

    async Task Sync(bool writing)
    {
        busy = true;
        reload.IsEnabled = publish.IsEnabled = false;
        foreach (var box in inputs) box.IsEnabled = false;
        status.Text = writing ? "Publishing and verifying…" : "Loading live figures…";
        try
        {
            original = await InvokePublisher(writing ? "publish" : "export", writing ? draft : null);
            if (writing) original["base"] = original["asOf"];
            var stamp = DateTimeOffset.Parse((string)original["base"], US);
            var mallorca = TimeZoneInfo.ConvertTime(stamp, TimeZoneInfo.FindSystemTimeZoneById("Romance Standard Time"));
            Find<TextBlock>("Stamp").Text = "Live snapshot   /   " + mallorca.ToString("d MMM yyyy   HH:mm", US) + " Mallorca";
            for (int a = 0; a < 2; a++)
                for (int i = 0; i < Fields.Length; i++)
                {
                    var value = Convert.ToDecimal(((Json)original[Accounts[a]])[Fields[i]]);
                    inputs[a, i].Text = Format(value, i);
                }
            Refresh();
            if (writing) status.Text = "Published and verified. Reload the site to view.";
        }
        catch (Exception ex)
        {
            if (original == null) Find<TextBlock>("Stamp").Text = "Live snapshot unavailable";
            status.Text = writing ? "Publish unconfirmed. Your edits are still here." : "Unable to refresh. Try Reload.";
            MessageBox.Show(window, ex.Message, "Portfolio Updater", MessageBoxButton.OK, MessageBoxImage.Warning);
        }
        finally
        {
            busy = false;
            reload.IsEnabled = true;
            publish.IsEnabled = draft != null;
            foreach (var box in inputs) box.IsEnabled = original != null;
        }
    }

    static string Format(decimal value, int i) { return value.ToString(i < 5 ? "N2" : "0", US); }

    static bool ReadNumber(string text, bool count, out decimal number)
    {
        number = 0;
        string s = text.Trim().Replace('−', '-');
        if (count && !Regex.IsMatch(s, @"^\d+$")) return false;
        if (!count)
        {
            s = Regex.Replace(s, @"^([+-]?)\$\s*", "$1").TrimEnd('%').TrimEnd();
            if (Regex.IsMatch(s, @"^[+-]?\d{1,3}(,\d{3})+\.\d{1,2}$")) s = s.Replace(",", "");
            if (Regex.IsMatch(s, @"^[+-]?\d{1,3}(\.\d{3})+,\d{1,2}$")) s = s.Replace(".", "");
            if (!Regex.IsMatch(s, @"^[+-]?\d+([.,]\d{1,2})?$")) return false;
            s = s.Replace(',', '.');
        }
        return decimal.TryParse(s, NumberStyles.AllowDecimalPoint | NumberStyles.AllowLeadingSign, US, out number)
            && Math.Abs(number) <= 1000000000000m;
    }

    void Refresh()
    {
        changes.Clear();
        bool valid = true;
        var next = new Json { { "base", original["base"] }, { "asOf", null } };
        for (int a = 0; a < 2; a++)
        {
            var account = new Json();
            var previous = (Json)original[Accounts[a]];
            decimal total = 0;
            bool countsValid = true;
            for (int i = 0; i < Fields.Length; i++)
            {
                var box = inputs[a, i];
                decimal value;
                var before = Convert.ToDecimal(previous[Fields[i]]);
                if (!ReadNumber(box.Text, i >= 5, out value))
                {
                    valid = false;
                    if (i >= 5) countsValid = false;
                    box.BorderBrush = Brushes.Crimson;
                    changes.Add("Invalid " + Labels[i]);
                    continue;
                }
                account[Fields[i]] = value;
                if (i >= 5) total += value;
                box.ClearValue(Control.BorderBrushProperty);
                if (before == value) continue;
                box.BorderBrush = Brushes.RoyalBlue;
                changes.Add((a == 0 ? "Active" : "Passive") + " · " + Labels[i] + "   "
                    + Format(before, i) + "  →  " + Format(value, i));
            }
            next[Accounts[a]] = account;
            Find<TextBlock>(a == 0 ? "TotalActive" : "TotalPassive").Text = countsValid ? total.ToString("N0", US) : "—";
        }
        draft = valid && changes.Count > 0 ? next : null;
        publish.IsEnabled = draft != null;
        status.Text = !valid ? "Use up to two decimals and whole, non-negative trade counts."
            : changes.Count == 0 ? "Up to date. Enter returns as percentages."
            : changes.Count == 1 ? "1 unpublished change" : changes.Count + " unpublished changes";
    }

    void ShowReference(BitmapSource bitmap)
    {
        try
        {
            if (bitmap == null)
            {
                var dialog = new OpenFileDialog { Filter = "Screenshots|*.png;*.jpg;*.jpeg;*.bmp" };
                if (dialog.ShowDialog(window) != true) return;
                using (var file = File.OpenRead(dialog.FileName))
                    bitmap = BitmapFrame.Create(file, BitmapCreateOptions.None, BitmapCacheOption.OnLoad);
            }
            var preview = new Window {
                Title = "Screenshot  ·  Local reference only", Owner = window,
                Content = new Image { Source = bitmap, Stretch = Stretch.Uniform },
                Background = Brushes.Black, Width = 620, Height = 470,
                Left = Math.Max(SystemParameters.WorkArea.Left, Math.Min(window.Left + window.ActualWidth,
                    SystemParameters.WorkArea.Right - 620)), Top = window.Top
            };
            preview.Show();
        }
        catch (Exception ex) { MessageBox.Show(window, ex.Message, "Cannot open screenshot"); }
    }
}
