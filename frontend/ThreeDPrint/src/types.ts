export interface Product {
  id: number;
  name: string;
  price: number;
  material: string;
  color: string;
}

export interface User {
  name: string;
  email: string;
  avatarUrl?: string;
  staff?: boolean;
}

export interface Order {
  id: number;
  products: Product[];
  totalPrice: number;
  orderDate: string;
}
