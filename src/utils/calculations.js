/**
 * Math helpers used across dashboard features.
 */

/**
 * Returns the portfolio total from a list of holdings.
 * Each holding can include: { amount, currentPrice }
 */
export function calculatePortfolioValue(holdings = []) {
  return holdings.reduce((total, item) => {
    const amount = Number(item?.amount) || 0;
    const currentPrice = Number(item?.currentPrice) || 0;
    return total + amount * currentPrice;
  }, 0);
}

function toSafeNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Build normalized gains summary from API totals.
 * API can provide net totals; this converts them into profits/loss buckets.
 */
export function buildCapitalGainsSummaryFromApi(capitalGainsData) {
  const shortTermNet = toSafeNumber(capitalGainsData?.totals?.shortTerm);
  const longTermNet = toSafeNumber(capitalGainsData?.totals?.longTerm);

  const shortTermProfits = shortTermNet > 0 ? shortTermNet : 0;
  const shortTermLosses = shortTermNet < 0 ? Math.abs(shortTermNet) : 0;
  const longTermProfits = longTermNet > 0 ? longTermNet : 0;
  const longTermLosses = longTermNet < 0 ? Math.abs(longTermNet) : 0;

  return {
    shortTermProfits,
    shortTermLosses,
    netShortTermGains: shortTermProfits - shortTermLosses,
    longTermProfits,
    longTermLosses,
    netLongTermGains: longTermProfits - longTermLosses,
    realisedCapitalGains: shortTermNet + longTermNet,
  };
}

/**
 * Apply selected holdings to capital gains using harvesting rules.
 */
export function applyTaxLossHarvesting(initialSummary, selectedHoldings = []) {
  const baseShortTermProfits = toSafeNumber(initialSummary?.shortTermProfits);
  const baseShortTermLosses = toSafeNumber(initialSummary?.shortTermLosses);
  const baseLongTermProfits = toSafeNumber(initialSummary?.longTermProfits);
  const baseLongTermLosses = toSafeNumber(initialSummary?.longTermLosses);

  const harvested = selectedHoldings.reduce(
    (acc, holding) => {
      const stcg = toSafeNumber(holding?.shortTermGain);
      const ltcg = toSafeNumber(holding?.longTermGain);

      if (stcg > 0) acc.shortTermProfits += stcg;
      if (stcg < 0) acc.shortTermLosses += Math.abs(stcg);

      if (ltcg > 0) acc.longTermProfits += ltcg;
      if (ltcg < 0) acc.longTermLosses += Math.abs(ltcg);

      return acc;
    },
    {
      shortTermProfits: baseShortTermProfits,
      shortTermLosses: baseShortTermLosses,
      longTermProfits: baseLongTermProfits,
      longTermLosses: baseLongTermLosses,
    }
  );

  const netShortTermGains = harvested.shortTermProfits - harvested.shortTermLosses;
  const netLongTermGains = harvested.longTermProfits - harvested.longTermLosses;

  return {
    ...harvested,
    netShortTermGains,
    netLongTermGains,
    realisedCapitalGains: netShortTermGains + netLongTermGains,
  };
}

/**
 * Calculate how much gains are reduced after harvesting.
 */
export function calculateHarvestingSavings(preHarvestingGains, postHarvestingGains) {
  const pre = toSafeNumber(preHarvestingGains);
  const post = toSafeNumber(postHarvestingGains);
  const savings = pre - post;

  return {
    savings,
    shouldShowSavingsMessage: savings > 0,
  };
}

/**
 * Build holdings table rows from raw holdings and selected IDs.
 */
export function buildHoldingTableRows(holdings = [], selectedHoldingIds = []) {
  const selectedIdSet = new Set(selectedHoldingIds);

  return holdings.map((item) => {
    // Support both simple mock shape and richer API response shape.
    const amount = toSafeNumber(item?.holdingQuantity ?? item?.amount);
    const currentPrice = toSafeNumber(item?.currentPrice);
    const averageBuyPrice = toSafeNumber(item?.averageBuyPrice);
    const currentValue = amount * currentPrice;
    const investedValue = amount * averageBuyPrice;
    const profitLoss = currentValue - investedValue;
    const shortTermGain = profitLoss * 0.6;
    const longTermGain = profitLoss * 0.4;
    const isSelected = selectedIdSet.has(item?.id);

    return {
      ...item,
      name: item?.coinId ? item.coinId.charAt(0).toUpperCase() + item.coinId.slice(1) : 'Unknown',
      logoUrl: item?.logoUrl ?? item?.coinLogo ?? item?.logo ?? '',
      holdings: amount,
      currentValue,
      profitLoss,
      shortTermGain,
      longTermGain,
      // If API provides totalHolding, prefer it for sell amount.
      amountToSell: isSelected ? toSafeNumber(item?.totalHolding) || currentValue : 0,
    };
  });
}

/**
 * Filter selected rows by IDs.
 */
export function getSelectedRowsByIds(rows = [], selectedHoldingIds = []) {
  if (selectedHoldingIds.length === 0) return [];
  const selectedIdSet = new Set(selectedHoldingIds);
  return rows.filter((row) => selectedIdSet.has(row?.id));
}
