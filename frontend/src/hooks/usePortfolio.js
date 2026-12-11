import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api';
import { FALLBACK_PORTFOLIO } from '../data/fallbackPortfolio';

export function usePortfolio() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);

  const loadPortfolio = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.getPortfolio();
      setData(res);
      setUsingFallback(false);
    } catch {
      // Graceful fallback to static portfolio data if database/API is temporarily unreachable
      setData(FALLBACK_PORTFOLIO);
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  return { data, loading, error, usingFallback, reload: loadPortfolio };
}
