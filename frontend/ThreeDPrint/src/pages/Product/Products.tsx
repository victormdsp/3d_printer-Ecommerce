import { useEffect } from 'react';
import { ProductCard } from './ProductCard';
import { products } from '../../data/products';
import { SearchFilter } from '../../components/SearchFilter';

export function Products() {
  const results = products.filter((p) => p.name.toLowerCase());

  const getProducts = async () => {

  };

  useEffect(() => {
    // await getProducts();
  }, []);

  return (
    <section>
      <h1>Products</h1>
      <SearchFilter apiFunction={getProducts} />
      {results.length ? (
        <div className="grid">
          {results.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p>No products found.</p>
      )}
    </section>
  );
}
