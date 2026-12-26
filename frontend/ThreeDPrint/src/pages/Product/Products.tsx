import { useState } from 'react';
import { ProductCard } from './ProductCard';
import { products } from '../../data/products';

export function Products() {
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const results = products.filter((p) => p.name.toLowerCase().includes(term));

  return (
    <section>
      <h1>Products</h1>
      <input
        type="search"
        className="search"
        placeholder="Search by name"
        aria-label="Search products by name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {results.length ? (
        <div className="grid">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p>No products match “{query}”. Try a shorter name.</p>
      )}
    </section>
  );
}
