import { useQuery } from '@tanstack/react-query';
import type { Order, Product } from '../types';

interface Resources {
  products: Product[];
  orders: Order[];
}

type Params = Record<string, string | number | undefined>;

export function useResource<K extends keyof Resources>(name: K, params: Params = {}) {
  return useQuery({
    queryKey: [name, params],
    queryFn: async ({ signal }): Promise<Resources[K]> => {
      const search = new URLSearchParams();
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== '') search.set(key, String(value));
      }
      const res = await fetch(`${import.meta.env.API_URL}/api/${name}?${search}`, { signal });
      if (!res.ok) throw new Error(`Could not load ${name}`);
      return res.json();
    },
  });
}