import { formatINRCurrency } from '../../utils/formatters';

/**
 * Pre-harvesting summary card.
 * Displays realized gains/losses before tax-loss harvesting actions.
 */
function PreHarvestingCard({
  shortTermProfits,
  shortTermLosses,
  netShortTermGains,
  longTermProfits,
  longTermLosses,
  netLongTermGains,
  realisedCapitalGains,
}) {
  const metrics = [
    { label: 'Short Term Profits', value: shortTermProfits },
    { label: 'Short Term Losses', value: shortTermLosses },
    { label: 'Net Short Term Gains', value: netShortTermGains },
    { label: 'Long Term Profits', value: longTermProfits },
    { label: 'Long Term Losses', value: longTermLosses },
    { label: 'Net Long Term Gains', value: netLongTermGains },
  ];

  const isOverallPositive = Number(realisedCapitalGains) >= 0;

  return (
    <section className="dashboard-card dashboard-card-hover p-5 sm:p-6">
      <div className="flex flex-col gap-2 border-b border-slate-800 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Pre-Harvesting</p>
        <h3 className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">Capital Gains Overview</h3>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 transition-colors duration-200 hover:border-slate-700"
          >
            <p className="text-sm text-slate-400">{metric.label}</p>
            <p className="mt-2 text-lg font-semibold text-slate-100">{formatINRCurrency(metric.value)}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/80 p-4">
        <p className="text-sm text-slate-400">Realised Capital Gains</p>
        <p className={`mt-2 text-2xl font-semibold ${isOverallPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
          {formatINRCurrency(realisedCapitalGains)}
        </p>
      </div>
    </section>
  );
}

export default PreHarvestingCard;
