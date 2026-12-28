import { Modal } from '../../../components/Modal';
import { ProductForm, type IProductFormInitial, type IUploadPayload } from './ProductForm';

export type { IUploadPayload } from './ProductForm';
export type { IProductFormInitial } from './ProductForm';

interface IUploadProduct {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: IUploadPayload) => void;
  initial?: IProductFormInitial;
  submitLabel?: string;
  requireFile?: boolean;
}

export const UploadProductModal = ({ upload }: { upload: IUploadProduct }) => {
  const { open, onClose, onSubmit, initial, submitLabel, requireFile } = upload;

  return (
    <Modal modal={{
      open,
      title: 'Upload product',
      onClose,
      children: (
        <ProductForm form={{ initial, submitLabel, requireFile, onCancel: onClose, onSubmit }} />
      ),
    }} />
  );
};
