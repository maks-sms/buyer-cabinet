import { useEffect, useState } from 'react';
import type { Order } from '../types';
import { fetchOrder } from './api';

interface State {
  order: Order | null;
  loading: boolean;
  error: string | null;
}

export function useOrder() {
  const [state, setState] = useState<State>({
    order: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    fetchOrder()
      .then((order) => {
        if (!cancelled) setState({ order, loading: false, error: null });
      })
      .catch((e: Error) => {
        if (!cancelled) setState({ order: null, loading: false, error: e.message });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}