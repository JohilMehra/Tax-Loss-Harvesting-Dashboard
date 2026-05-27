import test from 'node:test';
import assert from 'node:assert/strict';

import {
  applyTaxLossHarvesting,
  buildCapitalGainsSummaryFromApi,
  buildHoldingTableRows,
  calculateHarvestingSavings,
  calculatePortfolioValue,
  getSelectedRowsByIds,
} from '../src/utils/calculations.js';

test('calculatePortfolioValue returns total from holdings', () => {
  const holdings = [
    { amount: 2, currentPrice: 100 },
    { amount: 1.5, currentPrice: 50 },
  ];

  assert.equal(calculatePortfolioValue(holdings), 275);
});

test('buildCapitalGainsSummaryFromApi normalizes positive and negative totals', () => {
  const summary = buildCapitalGainsSummaryFromApi({
    totals: {
      shortTerm: 1200,
      longTerm: -450,
    },
  });

  assert.deepEqual(summary, {
    shortTermProfits: 1200,
    shortTermLosses: 0,
    netShortTermGains: 1200,
    longTermProfits: 0,
    longTermLosses: 450,
    netLongTermGains: -450,
    realisedCapitalGains: 750,
  });
});

test('applyTaxLossHarvesting applies STCG/LTCG rules correctly', () => {
  const initialSummary = {
    shortTermProfits: 1000,
    shortTermLosses: 100,
    longTermProfits: 500,
    longTermLosses: 50,
  };

  const selectedHoldings = [
    { shortTermGain: 200, longTermGain: -80 },
    { shortTermGain: -150, longTermGain: 40 },
  ];

  const result = applyTaxLossHarvesting(initialSummary, selectedHoldings);

  assert.deepEqual(result, {
    shortTermProfits: 1200,
    shortTermLosses: 250,
    longTermProfits: 540,
    longTermLosses: 130,
    netShortTermGains: 950,
    netLongTermGains: 410,
    realisedCapitalGains: 1360,
  });
});

test('calculateHarvestingSavings returns message flag only when pre > post', () => {
  const gainReduced = calculateHarvestingSavings(2000, 1500);
  assert.equal(gainReduced.savings, 500);
  assert.equal(gainReduced.shouldShowSavingsMessage, true);

  const noSavings = calculateHarvestingSavings(1500, 1500);
  assert.equal(noSavings.savings, 0);
  assert.equal(noSavings.shouldShowSavingsMessage, false);
});

test('buildHoldingTableRows computes gains and amountToSell based on selection', () => {
  const holdings = [
    {
      id: 'h1',
      coinId: 'bitcoin',
      amount: 1,
      averageBuyPrice: 500,
      currentPrice: 600,
    },
  ];

  const [selectedRow] = buildHoldingTableRows(holdings, ['h1']);
  assert.equal(selectedRow.name, 'Bitcoin');
  assert.equal(selectedRow.currentValue, 600);
  assert.equal(selectedRow.profitLoss, 100);
  assert.equal(selectedRow.shortTermGain, 60);
  assert.equal(selectedRow.longTermGain, 40);
  assert.equal(selectedRow.amountToSell, 600);

  const [unselectedRow] = buildHoldingTableRows(holdings, []);
  assert.equal(unselectedRow.amountToSell, 0);
});

test('getSelectedRowsByIds returns only selected rows', () => {
  const rows = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  const selectedRows = getSelectedRowsByIds(rows, ['a', 'c']);

  assert.deepEqual(selectedRows, [{ id: 'a' }, { id: 'c' }]);
});
