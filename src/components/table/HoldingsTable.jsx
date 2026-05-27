import { useMemo, useState } from 'react';
import { formatINRCurrency } from '../../utils/formatters';

function HoldingsTable({
  rows = [],
  selectedIds,
  onSelectionChange,
  idKey = 'id',
  className = '',
}) {
  const [internalSelectedIds, setInternalSelectedIds] = useState([]);
  const isControlled = Array.isArray(selectedIds);
  const activeSelectedIds = isControlled ? selectedIds : internalSelectedIds;

  const allRowIds = useMemo(() => rows.map((row) => row[idKey]), [rows, idKey]);
  const selectedSet = useMemo(() => new Set(activeSelectedIds), [activeSelectedIds]);
  const selectedCount = allRowIds.filter((id) => selectedSet.has(id)).length;
  const allSelected = allRowIds.length > 0 && selectedCount === allRowIds.length;
  const someSelected = selectedCount > 0 && !allSelected;

  const updateSelection = (nextSelectedIds) => {
    if (!isControlled) {
      setInternalSelectedIds(nextSelectedIds);
    }
    if (onSelectionChange) {
      onSelectionChange(nextSelectedIds);
    }
  };

  const handleSelectAll = () => {
    updateSelection(allSelected ? [] : [...allRowIds]);
  };

  const handleToggleRow = (rowId) => {
    const next = selectedSet.has(rowId)
      ? activeSelectedIds.filter((id) => id !== rowId)
      : [...activeSelectedIds, rowId];
    updateSelection(next);
  };

  if (rows.length === 0) {
    return (
      <div className={`dashboard-card p-8 text-center sm:p-10 ${className}`}>
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 text-2xl">
          $
        </div>
        <h3 className="text-lg font-semibold text-slate-100">No holdings yet</h3>
        <p className="mt-2 text-sm text-slate-400">
          Add your crypto assets to start tracking tax loss harvesting opportunities.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/85 shadow-xl shadow-slate-950/40 ${className}`}
    >
      <div className="max-h-[520px] overflow-x-auto overflow-y-auto">
        <table className="w-full min-w-[760px] text-left sm:min-w-[860px]" aria-label="Tax loss harvesting holdings table">
          <caption className="sr-only">Holdings and projected tax-loss harvesting outcomes</caption>
          <thead className="text-xs uppercase tracking-wide text-slate-300">
            <tr>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">
                <input
                  type="checkbox"
                  className="dashboard-checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={handleSelectAll}
                  aria-label="Select all holdings"
                />
              </th>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">Asset</th>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">Holdings</th>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">Avg Buy Price</th>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">Current Price</th>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">Short-Term Gain</th>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">Long-Term Gain</th>
              <th className="sticky top-0 z-10 bg-slate-900/95 px-3 py-3 backdrop-blur sm:px-4" scope="col">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row[idKey]}
                className="border-t border-slate-800/80 transition-all duration-200 hover:bg-slate-800/40"
              >
                <td className="px-3 py-3.5 sm:px-4">
                  <input
                    type="checkbox"
                    className="dashboard-checkbox"
                    checked={selectedSet.has(row[idKey])}
                    onChange={() => handleToggleRow(row[idKey])}
                    aria-label={`Select ${row.name || row.symbol || 'asset'}`}
                  />
                </td>
                <td className="px-3 py-3.5 sm:px-4">
                  <div className="flex items-center gap-3">
                    {row.logoUrl ? (
                      <img
                        src={row.logoUrl}
                        alt={`${row.name || row.symbol} logo`}
                        className="h-8 w-8 rounded-full object-cover ring-1 ring-slate-700"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-semibold text-slate-200 ring-1 ring-slate-600">
                        {(row.symbol || row.name || '?').slice(0, 1)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-slate-100">{row.name}</p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">{row.symbol}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3.5 text-slate-200 sm:px-4">{row.holdings ?? row.amount}</td>
                <td className="px-3 py-3.5 text-slate-200 sm:px-4">{formatINRCurrency(row.averageBuyPrice)}</td>
                <td className="px-3 py-3.5 text-slate-200 sm:px-4">{formatINRCurrency(row.currentPrice)}</td>
                <td
                  className={`px-3 py-3.5 font-medium ${(row.shortTermGain ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'} sm:px-4`}
                >
                  {formatINRCurrency(row.shortTermGain ?? 0)}
                </td>
                <td
                  className={`px-3 py-3.5 font-medium ${(row.longTermGain ?? 0) >= 0 ? 'text-emerald-400' : 'text-rose-400'} sm:px-4`}
                >
                  {formatINRCurrency(row.longTermGain ?? 0)}
                </td>
                <td className="px-3 py-3.5 font-semibold text-cyan-300 sm:px-4">
                  {formatINRCurrency(row.amountToSell ?? 0)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HoldingsTable;
