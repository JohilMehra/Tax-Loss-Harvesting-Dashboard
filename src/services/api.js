/**
 * API service layer for external requests.
 * Keep all HTTP logic here so UI components stay simple.
 */
import { mockCapitalGains, mockHoldings } from '../data/mockData';

/**
 * Simulates network latency and optional failures for mock APIs.
 */
function simulateApiResponse(data, { delay = 800, shouldFail = false } = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Mock API request failed. Please try again.'));
        return;
      }

      resolve(data);
    }, delay);
  });
}

/**
 * Mock endpoint for holdings data.
 */
export async function fetchHoldings({ shouldFail = false } = {}) {
  try {
    const data = await simulateApiResponse(mockHoldings, {
      delay: 900,
      shouldFail,
    });
    return data;
  } catch (error) {
    throw new Error(`fetchHoldings failed: ${error.message}`);
  }
}

/**
 * Mock endpoint for capital gains summary + transactions.
 */
export async function fetchCapitalGains({ shouldFail = false } = {}) {
  try {
    const data = await simulateApiResponse(mockCapitalGains, {
      delay: 1100,
      shouldFail,
    });
    return data;
  } catch (error) {
    throw new Error(`fetchCapitalGains failed: ${error.message}`);
  }
}

const apiService = {
  fetchHoldings,
  fetchCapitalGains,
};

export default apiService;
