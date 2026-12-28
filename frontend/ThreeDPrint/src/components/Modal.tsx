import type { ReactNode } from 'react';

export interface IModal {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}

export const Modal = ({ modal }: { modal: IModal }) => {
  const { open, title, onClose, children, wide } = modal;
  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={wide ? 'modal modal-wide' : 'modal'} role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>
        {children}
      </div>
    </div>
  );
};
