import type { Order, Product } from '../../types';
import { useEffect, useState } from 'react';
import { orders } from '../../data/orders';
import './Orders.css';

export function Orders() {
   const [orderList, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        // Fetch orders from API or use mock data
        // const fetchOrders = async () => {};

        setOrders(orders);
    }, []);

  return (
    <div className="orders">
      <h1>Orders</h1>
      {orderList.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <ul className="order-list">
          {orderList.map((order) => (
            <li key={order.id} className="order-card">
              <header className="order-head">
                <div>
                  <h2>Order #{order.id}</h2>
                  <p>{order.orderDate}</p>
                </div>
                <strong>${order.totalPrice}</strong>
              </header>
              <ul className="order-items">
                {order.products.map((product: Product) => (
                  <li key={product.id}>
                    <span className="swatch" style={{ background: product.color }} aria-hidden="true" />
                    <div>
                      <span>{product.name}</span>
                      <small>{product.material}, {product.color}</small>
                    </div>
                    <span className="item-price">${product.price}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}