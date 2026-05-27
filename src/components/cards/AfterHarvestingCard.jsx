import { formatINRCurrency } from '../../utils/formatters';

/**
 * Post-harvesting summary card.
 * Displays realized gains/losses after tax-loss harvesting actions.
 */
function AfterHarvestingCard({
  shortTermProfits,
  shortTermLosses,
  netShortTermGains,
  longTermProfits,
  longTermLosses,
  netLongTermGains,
  realisedCapitalGains,
  savings = 0,
  showSavingsMessage = false,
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
    <section className="dashboard-card dashboard-card-hover border-blue-800/60 bg-blue-950/45 p-5 sm:p-6">
      <div className="flex flex-col gap-2 border-b border-blue-800/50 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">After Harvesting</p>
        <h3 className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">Updated Capital Gains</h3>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-blue-900/70 bg-slate-950/60 p-4 transition-colors duration-200 hover:border-blue-700/70"
          >
            <p className="text-sm text-blue-200/80">{metric.label}</p>
            <p className="mt-2 text-lg font-semibold text-slate-100">{formatINRCurrency(metric.value)}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-blue-800/50 bg-slate-950/60 p-4">
        <p className="text-sm text-blue-200/80">Realised Capital Gains</p>
        <p className={`mt-2 text-2xl font-semibold ${isOverallPositive ? 'text-cyan-300' : 'text-rose-300'}`}>
          {formatINRCurrency(realisedCapitalGains)}
        </p>
      </div>

      {showSavingsMessage ? (
        <div className="mt-4 rounded-xl border border-cyan-700/60 bg-cyan-900/20 p-4">
          <p className="text-sm font-medium text-cyan-200">
            You&apos;re going to save {formatINRCurrency(savings)}
          </p>
        </div>
      ) : null}
    </section>
  );
}

export default AfterHarvestingCard;
