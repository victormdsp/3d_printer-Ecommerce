import { useQuery } from '@tanstack/react-query';
import type { IProduct } from '../Interfaces/IProduct';
import type { IOrder } from '../Interfaces/IOrder';

interface Resources {
  products: IProduct[];
  orders: IOrder[];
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

export async function fetchRequest(url: string, method: string, payload: any) {
  const res = await fetch(url, {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  return res;
}