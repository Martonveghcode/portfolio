import { useEffect, useState } from "react";
import { fallbackSnapshot, readSnapshot } from "./paperPortfolios";

const hour = 60 * 60 * 1000;
const day = 24 * hour;
let latest;
let checkedAt = 0;
let pending;

// Reuse a successful read across in-page navigation and React Strict Mode.
// A full reload starts fresh so a publish can be checked immediately.
async function refreshSnapshot() {
  if (latest && Date.now() - checkedAt < day) return latest;
  pending ??= readSnapshot().then(snapshot => {
    if (snapshot) {
      latest = snapshot;
      checkedAt = Date.now();
    }
    return latest;
  }).finally(() => { pending = undefined; });
  return pending;
}

function useSnapshot() {
  const [snapshot, setSnapshot] = useState(latest ?? fallbackSnapshot);
  useEffect(() => {
    let stopped = false;
    let timer;
    async function update() {
      try {
        const result = await refreshSnapshot();
        if (!stopped && result) setSnapshot(result);
      } catch {
        // Keep the last complete, dated snapshot visible while offline.
      }
      const untilNextCheck = checkedAt + day - Date.now();
      if (!stopped) timer = setTimeout(update, untilNextCheck > 0 ? untilNextCheck : hour);
    }
    update();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, []);
  return snapshot;
}

const managementLabels = {
  en: { active: "actively managed", passive: "passively managed" },
  es: { active: "gestión activa", passive: "gestión pasiva" },
  fr: { active: "gestion active", passive: "gestion passive" },
  de: { active: "aktiv verwaltet", passive: "passiv verwaltet" },
  hu: { active: "aktívan kezelt", passive: "passzívan kezelt" },
};

const tradeLabels = {
  en: { longEntries: "Long entries", shortEntries: "Short entries", trades: "trades", type: "Transaction type", count: "Count", longBuys: "Long buys", longSells: "Long sells", shortSells: "Short sells", shortCovers: "Short covers", total: "Total executions" },
  es: { longEntries: "Entradas en largo", shortEntries: "Entradas en corto", trades: "operaciones", type: "Tipo de operación", count: "Cantidad", longBuys: "Compras en largo", longSells: "Ventas de largos", shortSells: "Ventas en corto", shortCovers: "Cierres de cortos", total: "Total de ejecuciones" },
  fr: { longEntries: "Entrées en position longue", shortEntries: "Entrées en position courte", trades: "opérations", type: "Type de transaction", count: "Nombre", longBuys: "Achats en position longue", longSells: "Ventes de positions longues", shortSells: "Ventes à découvert", shortCovers: "Rachats de positions courtes", total: "Total des exécutions" },
  de: { longEntries: "Long-Einstiege", shortEntries: "Short-Einstiege", trades: "Trades", type: "Transaktionstyp", count: "Anzahl", longBuys: "Long-Käufe", longSells: "Long-Verkäufe", shortSells: "Leerverkäufe", shortCovers: "Eindeckungen", total: "Ausführungen gesamt" },
  hu: { longEntries: "Long belépések", shortEntries: "Short belépések", trades: "ügylet", type: "Tranzakciótípus", count: "Darab", longBuys: "Long vételek", longSells: "Long eladások", shortSells: "Short eladások", shortCovers: "Short zárások", total: "Összes teljesítés" },
};

const labels = {
  en: { title: "Trading portfolios (paper)", portfolio: "Portfolio", updated: "Updated", localTime: "Mallorca time", accountValue: "Account value", dailyChange: "Today's change", annualReturn: "Annual return", cash: "Cash" },
  es: { title: "Carteras de trading (simulación)", portfolio: "Cartera", updated: "Actualizado a las", localTime: "hora de Mallorca", accountValue: "Valor de la cuenta", dailyChange: "Variación de hoy", annualReturn: "Rentabilidad anual", cash: "Efectivo" },
  fr: { title: "Portefeuilles de trading (simulation)", portfolio: "Portefeuille", updated: "Mis à jour à", localTime: "heure de Majorque", accountValue: "Valeur du compte", dailyChange: "Variation du jour", annualReturn: "Rendement annuel", cash: "Liquidités" },
  de: { title: "Handelsportfolios (simulierter Handel)", portfolio: "Portfolio", updated: "Aktualisiert um", localTime: "Ortszeit Mallorca", accountValue: "Kontowert", dailyChange: "Tagesänderung", annualReturn: "Jahresrendite", cash: "Barbestand" },
  hu: { title: "Kereskedési portfóliók (szimuláció)", portfolio: "Portfólió", updated: "Frissítve", localTime: "mallorcai idő szerint", accountValue: "Számlaérték", dailyChange: "Mai változás", annualReturn: "Éves hozam", cash: "Készpénz" },
};

function TradeBreakdown({ executions, language }) {
  const copy = tradeLabels[language] ?? tradeLabels.en;
  const { longBuys, shortSells } = executions;
  const entries = longBuys + shortSells;
  const longShare = entries ? longBuys / entries : 0;
  const shortShare = entries ? shortSells / entries : 0;
  const total = Object.values(executions).reduce((sum, count) => sum + count, 0);
  const percent = new Intl.NumberFormat(language, { style: "percent", maximumFractionDigits: 2 });

  return (
    <div className="portfolio-trades">
      <dl className="portfolio-trades__entries">
        <div><dt>{copy.longEntries}</dt><dd><strong>{percent.format(longShare)}</strong> {longBuys} {copy.trades}</dd></div>
        <div><dt>{copy.shortEntries}</dt><dd><strong>{percent.format(shortShare)}</strong> {shortSells} {copy.trades}</dd></div>
      </dl>
      <div className="portfolio-trades__bar" aria-hidden="true">
        <span style={{ width: `${longShare * 100}%` }} />
        <span style={{ width: `${shortShare * 100}%` }} />
      </div>
      <table className="portfolio-trades__table">
        <thead><tr><th scope="col">{copy.type}</th><th scope="col">{copy.count}</th></tr></thead>
        <tbody>
          {Object.entries(executions).map(([type, count]) => (
            <tr key={type}><th scope="row">{copy[type]}</th><td>{count}</td></tr>
          ))}
        </tbody>
        <tfoot><tr><th scope="row">{copy.total}</th><td>{total}</td></tr></tfoot>
      </table>
    </div>
  );
}

export default function PortfolioSnapshot({ language }) {
  const snapshot = useSnapshot();
  const copy = labels[language] ?? labels.en;
  const managementCopy = managementLabels[language] ?? managementLabels.en;
  const currencyOptions = { style: "currency", currency: "USD" };
  const currency = new Intl.NumberFormat(language, currencyOptions);
  const signedCurrency = new Intl.NumberFormat(language, { ...currencyOptions, signDisplay: "exceptZero" });
  const percent = new Intl.NumberFormat(language, { style: "percent", maximumFractionDigits: 2 });
  const snapshotDate = new Intl.DateTimeFormat(language === "en" ? "en-GB" : language, {
    dateStyle: "medium",
    timeZone: "Europe/Madrid",
  }).format(new Date(snapshot.asOf));
  const snapshotTime = new Intl.DateTimeFormat(language === "en" ? "en-US" : language, {
    hour: "numeric", minute: "2-digit", timeZone: "Europe/Madrid",
  }).format(new Date(snapshot.asOf));

  return (
    <article id="paper-portfolios" className="project-card portfolio-snapshot" aria-labelledby="portfolio-snapshot-heading">
      <div className="project-media portfolio-snapshot__screen">
        <header className="portfolio-snapshot__header">
          <h2 id="portfolio-snapshot-heading">{copy.title}</h2>
          <span className="portfolio-snapshot__badge" title={copy.localTime}>
            <time dateTime={snapshot.asOf} aria-label={`${copy.updated} ${snapshotTime}, ${snapshotDate}, ${copy.localTime}`}>
              {copy.updated} {snapshotTime}<br />{snapshotDate}
            </time>
          </span>
        </header>
        <div className="portfolio-snapshot__split">
          {["active", "passive"].map((management, index) => {
            const id = index + 1;
            const { accountValue, dailyChange, dailyReturnPct, annualReturnPct, cash,
              longBuys, longSells, shortSells, shortCovers } = snapshot[management];
            const executions = { longBuys, longSells, shortSells, shortCovers };
            return (
              <section key={id} className="portfolio-snapshot__account">
                <h3>{language === "hu" ? `${id}. ${copy.portfolio.toLowerCase()}` : `${copy.portfolio} ${id}`} ({managementCopy[management]})</h3>
                <dl className="portfolio-snapshot__stats">
                  <div><dt className="sr-only">{copy.accountValue}</dt><dd className="portfolio-snapshot__balance">{currency.format(accountValue)}</dd></div>
                  <div><dt>{copy.dailyChange}</dt><dd>{signedCurrency.format(dailyChange)} ({percent.format(dailyReturnPct / 100)})</dd></div>
                  <div><dt>{copy.annualReturn}</dt><dd>{percent.format(annualReturnPct / 100)}</dd></div>
                  <div><dt>{copy.cash}</dt><dd>{currency.format(cash)}</dd></div>
                </dl>
                <TradeBreakdown executions={executions} language={language} />
              </section>
            );
          })}
        </div>
      </div>
    </article>
  );
}
