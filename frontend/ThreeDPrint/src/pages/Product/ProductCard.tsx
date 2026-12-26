import { Link } from 'react-router-dom';
import type { Product } from '../../types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.id}`} className="card">
      <div className="card-art" style={{ color: product.color }} />
      <h3>{product.name}</h3>
      <p><strong>${product.price}</strong></p>
    </Link>
  );
}
