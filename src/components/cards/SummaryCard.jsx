import { formatCurrency, formatPercentage } from '../../utils/formatters';

/**
 * Reusable summary card for key dashboard metrics.
 */
function SummaryCard({ title, value, change }) {
  const isPositive = Number(change) >= 0;

  return (
    <div className="dashboard-card dashboard-card-hover p-4 sm:p-6">
      <p className="text-xs font-medium tracking-wide text-slate-400 sm:text-sm">{title}</p>
      <p className="mt-2.5 text-xl font-semibold tracking-tight text-slate-50 sm:mt-3 sm:text-3xl">
        {formatCurrency(value)}
      </p>
      <p
        className={`mt-3 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
          isPositive
            ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30'
            : 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-400/30'
        }`}
      >
        {formatPercentage(change)}
      </p>
    </div>
  );
}

export default SummaryCard;
