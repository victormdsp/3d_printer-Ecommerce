import type { Product } from '../types';
import { products } from './products';

// Staff-side product store. Seeds from the mock so the pages share uploads
// without prop drilling; swap for API state when the backend is ready.
let items: Product[] = [...products];

export const getStaffProducts = (): Product[] => items;

export const addStaffProduct = (product: Product): void => {
  items = [...items, product];
};

export const updateStaffProduct = (product: Product): void => {
  items = items.map((p) => (p.id === product.id ? product : p));
};

export const removeStaffProduct = (id: number): void => {
  items = items.filter((p) => p.id !== id);
};
