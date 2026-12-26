import type { Order } from '../types';

export const orders: Order[] = [
  {
    id: 1,
    products: [
      { id: 1, name: 'Articulated dragon', price: 24, material: 'PLA', color: '#1f9d8a' },
      { id: 2, name: 'Desk cable organizer', price: 9, material: 'PETG', color: '#3454d1' },
    ],
    totalPrice: 33,
    orderDate: '2023-06-01',
  },
  {
    id: 2,
    products: [
      { id: 3, name: 'Planter pot', price: 14, material: 'PLA', color: '#e8663d' },
      { id: 4, name: 'Headphone stand', price: 19, material: 'PETG', color: '#6b4fbb' },
    ],
    totalPrice: 33,
    orderDate: '2023-06-15',
  },
];

export default orders;