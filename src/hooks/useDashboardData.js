import { useCallback, useEffect, useState } from 'react';
import { fetchCapitalGains, fetchHoldings } from '../services/api';

/**
 * Fetches and manages dashboard API state.
 */
function useDashboardData() {
  const [holdings, setHoldings] = useState([]);
  const [capitalGains, setCapitalGains] = useState(null);
  const [selectedHoldingIds, setSelectedHoldingIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Guard state updates after unmount during async loading.
    let isMounted = true;

    async function loadDashboardData() {
      setLoading(true);
      setError('');

      try {
        const [holdingsData, gainsData] = await Promise.all([
          fetchHoldings(),
          fetchCapitalGains(),
        ]);

        if (!isMounted) return;

        setHoldings(holdingsData);
        setCapitalGains(gainsData);
        setSelectedHoldingIds([]);
      } catch (loadError) {
        if (!isMounted) return;
        setError(loadError.message || 'Failed to load dashboard data.');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadDashboardData();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSelectionChange = useCallback((nextSelectedIds) => {
    setSelectedHoldingIds(nextSelectedIds);
  }, []);

  return {
    holdings,
    capitalGains,
    selectedHoldingIds,
    loading,
    error,
    handleSelectionChange,
  };
}

export default useDashboardData;
