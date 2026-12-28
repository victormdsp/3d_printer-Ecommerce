import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ModelViewer } from '../ModelViewer';
import { products } from '../../../data/products';
import type { Product } from '../../../types';
import './ProductPage.css';

// extra cost over PLA. The backend should own these later.
const MATERIALS: Record<string, number> = { PLA: 0, PETG: 3, ABS: 4 };
const COLORS = [
  { name: 'Teal', value: '#1f9d8a' },
  { name: 'Blue', value: '#3454d1' },
  { name: 'Orange', value: '#e8663d' },
  { name: 'Purple', value: '#6b4fbb' },
  { name: 'Black', value: '#27313f' },
  { name: 'Yellow', value: '#d9a400' },
];

export function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <p>Product not found. <Link to="/products">Back to products</Link></p>;
  return <Customize key={product.id} product={product} />;
}

function Customize({ product }: { product: Product }) {
  const [color, setColor] = useState(product.color);
  const [material, setMaterial] = useState(product.material);
  const price = product.price - (MATERIALS[product.material] ?? 0) + (MATERIALS[material] ?? 0);

  return (
    <div className="product">
      <ModelViewer model={{ color }} />
      <div>
        <h1>{product.name}</h1>
        <p className="price">${price.toFixed(2)}</p>

        <fieldset>
          <legend>Color</legend>
          {COLORS.map((c) => (
            <button key={c.value} type="button" className="color" style={{ background: c.value }}
              aria-label={c.name} title={c.name} aria-pressed={color === c.value}
              onClick={() => setColor(c.value)} />
          ))}
        </fieldset>

        <fieldset>
          <legend>Material</legend>
          {Object.keys(MATERIALS).map((m) => (
            <button key={m} type="button" className="material" aria-pressed={material === m}
              onClick={() => setMaterial(m)}>
              {m}
            </button>
          ))}
        </fieldset>
      </div>
    </div>
  );
}
