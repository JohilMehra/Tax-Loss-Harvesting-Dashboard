/**
 * Local mock data for development and UI testing.
 */

export const mockHoldings = [
  {
    id: 'h-001',
    coinId: 'bitcoin',
    symbol: 'BTC',
    amount: 0.75,
    holdingQuantity: 0.75,
    totalHolding: 52125,
    logoUrl: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    averageBuyPrice: 51250,
    currentPrice: 69500,
    updatedAt: '2026-05-25T10:30:00.000Z',
  },
  {
    id: 'h-002',
    coinId: 'ethereum',
    symbol: 'ETH',
    amount: 4.2,
    holdingQuantity: 4.2,
    totalHolding: 15330,
    logoUrl: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    averageBuyPrice: 2840,
    currentPrice: 3650,
    updatedAt: '2026-05-26T14:20:00.000Z',
  },
  {
    id: 'h-003',
    coinId: 'solana',
    symbol: 'SOL',
    amount: 30,
    holdingQuantity: 30,
    totalHolding: 5175,
    logoUrl: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
    averageBuyPrice: 118.4,
    currentPrice: 172.5,
    updatedAt: '2026-05-27T08:15:00.000Z',
  },
];

export const mockCapitalGains = {
  currency: 'USD',
  taxYear: 2026,
  lastCalculatedAt: '2026-05-27T09:00:00.000Z',
  totals: {
    shortTerm: 1840.45,
    longTerm: 4325.12,
    total: 6165.57,
  },
  transactions: [
    {
      id: 'cg-001',
      symbol: 'BTC',
      quantity: 0.2,
      buyDate: '2025-03-05',
      sellDate: '2026-01-18',
      proceeds: 14200,
      costBasis: 10120,
      gain: 4080,
      term: 'long',
    },
    {
      id: 'cg-002',
      symbol: 'ETH',
      quantity: 1.5,
      buyDate: '2026-02-10',
      sellDate: '2026-04-12',
      proceeds: 5115,
      costBasis: 4460.25,
      gain: 654.75,
      term: 'short',
    },
    {
      id: 'cg-003',
      symbol: 'SOL',
      quantity: 10,
      buyDate: '2026-03-02',
      sellDate: '2026-05-05',
      proceeds: 1810,
      costBasis: 1704.3,
      gain: 105.7,
      term: 'short',
    },
  ],
};
