param([switch]$Shortcut)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$framework = Join-Path $env:SystemRoot 'Microsoft.NET\Framework64\v4.0.30319'
$output = Join-Path $root 'outputs\Portfolio Updater.exe'
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $output) | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $root 'work') | Out-Null
# Package the site's PNG as a Windows application icon.
Add-Type -AssemblyName System.Drawing
$favicon = [Drawing.Bitmap]::new((Join-Path $root 'public\favicon.png'))
$bitmap = [Drawing.Bitmap]::new($favicon, 48, 48)
$icon = [Drawing.Icon]::FromHandle($bitmap.GetHicon())
$file = [IO.File]::Create((Join-Path $root 'work\portfolio.ico'))
try { $icon.Save($file) } finally { $file.Dispose(); $icon.Dispose(); $bitmap.Dispose(); $favicon.Dispose() }
& "$framework\csc.exe" /nologo /target:winexe /codepage:65001 /optimize+ "/out:$output" `
    "/win32icon:$root\work\portfolio.ico" "/resource:$PSScriptRoot\Portfolio.xaml,Portfolio.xaml" `
    "/lib:$framework\WPF" /reference:WindowsBase.dll,PresentationCore.dll,PresentationFramework.dll,System.Xaml.dll,System.Web.Extensions.dll `
    "$PSScriptRoot\Portfolio.cs"
if ($LASTEXITCODE -ne 0) { throw 'Portfolio Updater build failed.' }
if ($Shortcut) {
    $location = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Portfolio Updater.lnk'
    $link = (New-Object -ComObject WScript.Shell).CreateShortcut($location)
    $link.TargetPath = $output
    $link.WorkingDirectory = $root
    $link.Description = 'Update the paper portfolios on marton.top'
    $link.Save()
}
Write-Output $output
