import { useMemo } from 'react';
import { AfterHarvestingCard, DashboardLayout, HoldingsTable, PreHarvestingCard } from './components';
import useDashboardData from './hooks/useDashboardData';
import {
  applyTaxLossHarvesting,
  buildHoldingTableRows,
  buildCapitalGainsSummaryFromApi,
  calculateHarvestingSavings,
  getSelectedRowsByIds,
} from './utils/calculations';

function HarvestingCardSkeleton() {
  return (
    <div className="dashboard-card p-5 sm:p-6">
      <div className="loading-shimmer h-4 w-36 rounded" />
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <div className="loading-shimmer h-16 rounded-xl" />
        <div className="loading-shimmer h-16 rounded-xl" />
        <div className="loading-shimmer h-16 rounded-xl" />
        <div className="loading-shimmer h-16 rounded-xl" />
        <div className="loading-shimmer h-16 rounded-xl" />
        <div className="loading-shimmer h-16 rounded-xl" />
      </div>
      <div className="loading-shimmer mt-5 h-20 rounded-xl" />
    </div>
  );
}

function HoldingsTableSkeleton() {
  return (
    <div className="dashboard-card p-4 sm:p-5">
      <div className="loading-shimmer mb-4 h-5 w-52 rounded" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
            <div className="loading-shimmer h-4 rounded" />
            <div className="loading-shimmer h-4 rounded" />
            <div className="loading-shimmer h-4 rounded" />
            <div className="loading-shimmer h-4 rounded" />
            <div className="loading-shimmer h-4 rounded" />
            <div className="loading-shimmer h-4 rounded" />
            <div className="loading-shimmer h-4 rounded" />
            <div className="loading-shimmer h-4 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  const {
    holdings,
    capitalGains,
    selectedHoldingIds,
    loading,
    error,
    handleSelectionChange,
  } = useDashboardData();

  const tableRows = useMemo(
    () => buildHoldingTableRows(holdings, selectedHoldingIds),
    [holdings, selectedHoldingIds]
  );

  const preHarvestingSummary = useMemo(
    () => buildCapitalGainsSummaryFromApi(capitalGains),
    [capitalGains]
  );

  const selectedRows = useMemo(
    () => getSelectedRowsByIds(tableRows, selectedHoldingIds),
    [tableRows, selectedHoldingIds]
  );

  const postHarvestingSummary = useMemo(
    () => applyTaxLossHarvesting(preHarvestingSummary, selectedRows),
    [preHarvestingSummary, selectedRows]
  );

  const savingsSummary = useMemo(
    () =>
      calculateHarvestingSavings(
        preHarvestingSummary.realisedCapitalGains,
        postHarvestingSummary.realisedCapitalGains
      ),
    [preHarvestingSummary.realisedCapitalGains, postHarvestingSummary.realisedCapitalGains]
  );

  return (
    <DashboardLayout title="Tax Loss Harvesting Dashboard">
      <section className="space-y-5 sm:space-y-8" aria-busy={loading}>
        {loading ? (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-6">
            <HarvestingCardSkeleton />
            <HarvestingCardSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-6">
            <PreHarvestingCard
              shortTermProfits={preHarvestingSummary.shortTermProfits}
              shortTermLosses={preHarvestingSummary.shortTermLosses}
              netShortTermGains={preHarvestingSummary.netShortTermGains}
              longTermProfits={preHarvestingSummary.longTermProfits}
              longTermLosses={preHarvestingSummary.longTermLosses}
              netLongTermGains={preHarvestingSummary.netLongTermGains}
              realisedCapitalGains={preHarvestingSummary.realisedCapitalGains}
            />
            <AfterHarvestingCard
              shortTermProfits={postHarvestingSummary.shortTermProfits}
              shortTermLosses={postHarvestingSummary.shortTermLosses}
              netShortTermGains={postHarvestingSummary.netShortTermGains}
              longTermProfits={postHarvestingSummary.longTermProfits}
              longTermLosses={postHarvestingSummary.longTermLosses}
              netLongTermGains={postHarvestingSummary.netLongTermGains}
              realisedCapitalGains={postHarvestingSummary.realisedCapitalGains}
              savings={savingsSummary.savings}
              showSavingsMessage={savingsSummary.shouldShowSavingsMessage}
            />
          </div>
        )}

        <section className="space-y-2.5 sm:space-y-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-lg font-semibold tracking-tight text-slate-100 sm:text-xl">Holdings</h2>
            <p className="text-sm text-slate-400">Updated from mock API</p>
          </div>
          <p className="text-xs text-slate-500 sm:hidden">Swipe left/right to view all table columns.</p>

          {loading ? (
            <HoldingsTableSkeleton />
          ) : (
            <HoldingsTable
              rows={tableRows}
              selectedIds={selectedHoldingIds}
              onSelectionChange={handleSelectionChange}
            />
          )}
        </section>

        {error ? (
          <div
            className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200"
            role="alert"
            aria-live="assertive"
          >
            {error}
          </div>
        ) : null}
      </section>
    </DashboardLayout>
  );
}

export default App;
