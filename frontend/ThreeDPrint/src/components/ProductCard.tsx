import type { Product } from '../types';

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <div className="card-art" style={{ color: product.color }} />
      <h3>{product.name}</h3>
      <p>
        <span>{product.material}</span>
        <strong>${product.price}</strong>
      </p>
    </article>
  );
}
