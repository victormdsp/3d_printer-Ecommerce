import type { IProduct } from './IProduct';

export interface IOrder {
  id: number;
  products: IProduct[];
  totalPrice: number;
  orderDate: string;
}