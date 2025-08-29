import { useState, useEffect, useMemo } from 'react';
import { parsePlans, Plan } from '../PlanModel.tsx';

const COACHING_BACKEND_PLANS_API = 'https://sitev4.vercel.app/api/plans/'
//const ORIGIN = 'https://jamieyu.contact';


interface UsePlanDataReturn {
  plans: Plan[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

async function fetchDataWithAcceptHeader(url: string) {
  //const headers = new Headers();
  //headers.set('Accept', 'application/json');
  //headers.set('Access-Control-Allow-Origin', ORIGIN)
  //headers.set('Access-Control-Allow-Methods', 'GET, POST, HEAD, OPTIONS')

  const response = await fetch(url, {
    method: 'GET',
    mode: 'cors',
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response;
}

export const usePlanData = (): UsePlanDataReturn => {
  const [rawPlans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetchDataWithAcceptHeader(COACHING_BACKEND_PLANS_API);
      const jsonData = await response.json();
      
      setPlans(jsonData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Memoized computed values
  const plans = useMemo(() => parsePlans(rawPlans), [rawPlans]);

  return {
    plans,
    loading,
    error,
    refetch: fetchData
  };
};