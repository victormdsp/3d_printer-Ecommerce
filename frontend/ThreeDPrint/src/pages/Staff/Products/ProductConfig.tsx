import { useState } from 'react';
import { ProductConfigCard } from './ProductConfigCard';
import { ProductModal } from './ProductModal';
import { UploadProductModal, type IUploadPayload } from './UploadProductModal';
import { SearchFilter } from '../../../components/SearchFilter';
import { addStaffProduct, getStaffProducts, removeStaffProduct, updateStaffProduct } from '../../../data/staffProducts';
import { materials, PLA_WHITE } from '../../../data/materials';
import type { Product } from '../../../types';

export function ProductConfig() {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<Product[]>(getStaffProducts());
  const [uploadOpen, setUploadOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const term = query.trim().toLowerCase();
  const results = items.filter((p) => p.name.toLowerCase().includes(term));

  const getProducts = async () => {

  };

  const handleUpload = (payload: IUploadPayload) => {
    const first = payload.materials.length
      ? materials.find((m) => m.id === payload.materials[0].id)
      : undefined;
    const item: Product = {
      id: Math.max(...getStaffProducts().map((p) => p.id), 0) + 1,
      name: payload.name,
      price: payload.price,
      material: first?.type.name ?? PLA_WHITE.material,
      color: first?.color ?? PLA_WHITE.color,
      totalAmount: payload.totalAmount,
      materials: payload.materials,
      modelUrl: payload.modelUrl,
      modelFormat: payload.modelFormat,
    };
    addStaffProduct(item);
    setItems(getStaffProducts());
    setUploadOpen(false);
  };

  const handleSave = (product: Product) => {
    updateStaffProduct(product);
    setItems(getStaffProducts());
    setSelected(null);
  };

  const handleRemove = (id: number) => {
    removeStaffProduct(id);
    setItems(getStaffProducts());
    setSelected(null);
  };

  return (
    <section>
      <div className="page-actions">
        <h1>Product configuration</h1>
        <button type="button" className="btn" onClick={() => setUploadOpen(true)}>Upload product</button>
      </div>
      <SearchFilter apiFunction={getProducts} value={query} onChange={setQuery} />
      {results.length ? (
        <div className="grid">
          {results.map((p) => <ProductConfigCard key={p.id} card={{ product: p, onSelect: setSelected }} />)}
        </div>
      ) : (
        <p>No products found.</p>
      )}
      <UploadProductModal upload={{ open: uploadOpen, onClose: () => setUploadOpen(false), onSubmit: handleUpload }} />
      <ProductModal modal={{ product: selected, onClose: () => setSelected(null), onSave: handleSave, onRemove: handleRemove }} />
    </section>
  );
}
