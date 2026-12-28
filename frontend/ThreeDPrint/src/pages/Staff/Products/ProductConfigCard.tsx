import type { Product } from '../../../types';

export interface IProductCard {
  product: Product;
  onSelect: (product: Product) => void;
}

export const ProductConfigCard = ({ card }: { card: IProductCard }) => {
  const { product, onSelect } = card;

  return (
    <button
      type="button"
      className={product.active === false ? 'card card-click card-inactive' : 'card card-click'}
      onClick={() => onSelect(product)}
    >
      <div className="card-art" style={{ color: product.color }} />
      <h3>
        {product.name}
        {' '}
        <span className={product.active === false ? 'badge-inactive' : 'badge-active'}>
          {product.active === false ? 'Inactive' : 'Active'}
        </span>
      </h3>
      <p><strong>${product.price}</strong></p>
    </button>
  );
};
