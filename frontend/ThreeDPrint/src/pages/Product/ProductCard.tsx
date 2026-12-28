import type { IProduct } from '../../Interfaces/IProduct';
import { LinkedCard } from '../../components/LinkedCard';

export function ProductCard({ product }: { product: IProduct }) {
  return (
    <LinkedCard to={`/products/${product.id}`}>
      <div className="card-art" style={{ color: product.color }} />
      <h3>{product.name}</h3>
      <p><strong>${product.price}</strong></p>
    </LinkedCard>
  );
}
