import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';

export function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Pick it. Buy it. It starts printing.</h1>
          <p>Every order goes straight to a printer once we’ve checked the material is in stock.</p>
          <Link to="/products" className="cta">Browse products</Link>
        </div>
        <div className="print" aria-hidden="true">
          <div className="nozzle" />
          <div className="layers" />
          <div className="bed" />
        </div>
      </section>

      <section>
        <h2>Popular prints</h2>
        <div className="grid">
          {products.slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
