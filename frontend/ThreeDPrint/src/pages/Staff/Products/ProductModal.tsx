import { useState } from 'react';
import { Modal } from '../../../components/Modal';
import { ModelViewer } from '../../Product/ModelViewer';
import { materials, PLA_WHITE } from '../../../data/materials';
import type { Product } from '../../../types';
import { ProductForm, type IUploadPayload } from './ProductForm';

export interface IProductModal {
  product: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
  onRemove: (id: number) => void;
}

export const ProductModal = ({ modal }: { modal: IProductModal }) => {
  const { product, onClose, onSave, onRemove } = modal;
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [previewColor, setPreviewColor] = useState(PLA_WHITE.color);

  const handleSelectionChange = (selection: { color?: string }) => {
    setPreviewColor(selection.color ?? PLA_WHITE.color);
  };

  if (!product) return null;

  const handleSave = (payload: IUploadPayload) => {
    const first = payload.materials.length
      ? materials.find((m) => m.id === payload.materials[0].id)
      : undefined;
    const updated: Product = {
      ...product,
      name: payload.name,
      totalAmount: payload.totalAmount,
      price: payload.price ?? product.price,
      materials: payload.materials,
      material: first?.type.name ?? PLA_WHITE.material,
      color: first?.color ?? PLA_WHITE.color,
      modelUrl: payload.modelUrl ?? product.modelUrl,
      modelFormat: payload.modelFormat ?? product.modelFormat,
    };
    onSave(updated);
  };

  const handleToggleActive = () => {
    onSave({ ...product, active: product.active === false });
    onClose();
  };

  const handleConfirmRemove = () => {
    onRemove(product.id);
    onClose();
  };

  const sideActions = (
    <div style={{ display: 'flex', gap: 8 }}>
      <button type="button" className="btn btn-secondary" onClick={handleToggleActive}>
        {product.active === false ? 'Activate' : 'Deactivate'}
      </button>
      {confirmRemove ? (
        <>
          <button type="button" className="btn btn-danger" onClick={handleConfirmRemove}>Confirm remove</button>
          <button type="button" className="btn btn-secondary" onClick={() => setConfirmRemove(false)}>Keep</button>
        </>
      ) : (
        <button type="button" className="btn btn-danger" onClick={() => setConfirmRemove(true)}>Remove</button>
      )}
    </div>
  );

  return (
    <Modal modal={{
      open: true,
      title: 'Edit product',
      onClose,
      wide: true,
      children: (
        <>
          <ModelViewer model={{ color: previewColor, modelUrl: product.modelUrl, modelFormat: product.modelFormat }} />
          <ProductForm
            key={product.id}
            form={{
              initial: {
                name: product.name,
                totalAmount: product.totalAmount ?? 0,
                price: product.price,
                amounts: Object.fromEntries((product.materials ?? []).map((m) => [m.id, m.amount])),
                modelUrl: product.modelUrl,
                modelFormat: product.modelFormat,
              },
              submitLabel: 'Save',
              requireFile: false,
              sideActions,
              onSelectionChange: handleSelectionChange,
              onSubmit: handleSave,
            }}
          />
        </>
      ),
    }} />
  );
};
