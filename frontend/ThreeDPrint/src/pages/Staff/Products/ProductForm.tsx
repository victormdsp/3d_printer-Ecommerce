import { useEffect, useState, type ReactNode } from 'react';
import { materials } from '../../../data/materials';

export interface IUploadPayload {
  name: string;
  totalAmount: number;
  price: number;
  materials: { id: number; amount: number }[];
  modelUrl?: string;
  modelFormat?: 'stl' | 'obj' | 'glb' | 'gltf';
}

export interface IProductFormInitial {
  name?: string;
  totalAmount?: number;
  price?: number;
  amounts?: Record<number, number>;
  modelUrl?: string;
  modelFormat?: 'stl' | 'obj' | 'glb' | 'gltf';
}

export interface IProductForm {
  initial?: IProductFormInitial;
  submitLabel?: string;
  requireFile?: boolean;
  onCancel?: () => void;
  sideActions?: ReactNode;
  onSelectionChange?: (selection: { color?: string }) => void;
  onSubmit: (payload: IUploadPayload) => void;
}

// Shared product form body: file picker, name, total grams and the material
// checklist with its allocation breakdown. Used by both upload and edit dialogs.
export const ProductForm = ({ form }: { form: IProductForm }) => {
  const { initial, submitLabel, requireFile, onCancel, sideActions, onSelectionChange, onSubmit } = form;
  const [name, setName] = useState(initial?.name ?? '');
  const [totalAmount, setTotalAmount] = useState(initial?.totalAmount ?? 0);
  const [price, setPrice] = useState(initial?.price ?? 0);
  const [amounts, setAmounts] = useState<Record<number, number>>(initial?.amounts ?? {});
  const [file, setFile] = useState<File | null>(null);

  const allocated = Object.values(amounts).reduce((sum, grams) => sum + grams, 0);
  const remaining = totalAmount - allocated;
  const needsFile = requireFile ?? true;
  const disabled = (!needsFile ? false : !file) || !name.trim() || remaining !== 0;

  const toggleMaterial = (id: number, checked: boolean) => {
    setAmounts((prev) => {
      const next = { ...prev };
      if (checked) next[id] = next[id] ?? 0;
      else delete next[id];
      return next;
    });
  };

  // reports the first checked material's color, or undefined when none is checked
  useEffect(() => {
    const firstId = Number(Object.keys(amounts)[0]);
    const first = materials.find((m) => m.id === firstId);
    onSelectionChange?.({ color: first?.color });
  }, [amounts, onSelectionChange]);

  const handleSubmit = () => {
    if (disabled) return;
    const ext = file?.name.split('.').pop()?.toLowerCase();
    const modelFormat: IUploadPayload['modelFormat'] =
      ext === 'obj' || ext === 'glb' || ext === 'gltf' ? ext : file ? 'stl' : initial?.modelFormat;
    const payload: IUploadPayload = {
      name,
      totalAmount,
      price,
      materials: Object.entries(amounts).map(([id, amount]) => ({ id: Number(id), amount })),
      modelUrl: file ? URL.createObjectURL(file) : initial?.modelUrl,
      modelFormat,
    };
    onSubmit(payload);
    setName('');
    setTotalAmount(0);
    setPrice(0);
    setAmounts({});
    setFile(null);
  };

  return (
    <>
      <label className="file-field">
        3D model
        <input
          type="file"
          accept=".stl,.obj,.glb,.gltf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>
      {file ? <p style={{ color: 'var(--muted)', margin: '4px 0 0' }}>{file.name}</p> : null}

      <label>
        Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <label>
        Price ($)
        <input type="number" min={0} step={0.01} value={price} onChange={(e) => setPrice(Number(e.target.value) || 0)} />
      </label>

      <label>
        Total amount (g)
        <input type="number" min={0} value={totalAmount} onChange={(e) => setTotalAmount(Number(e.target.value))} />
      </label>

      <fieldset>
        <legend>Materials</legend>
        <div className="material-list">
          {materials.map((m) => {
            const checked = amounts[m.id] !== undefined;
            return (
              <div className="material-item" key={m.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => toggleMaterial(m.id, e.target.checked)}
                  />
                  {' '}{m.name} — {m.type.name}{' '}
                  <span
                    aria-hidden
                    style={{ display: 'inline-block', width: 12, height: 12, borderRadius: 3, background: m.color }}
                  />
                </label>
                {checked ? (
                  <input
                    type="number"
                    className="qty"
                    min={0}
                    value={amounts[m.id] ?? 0}
                    onChange={(e) => setAmounts((prev) => ({ ...prev, [m.id]: Number(e.target.value) }))}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </fieldset>

      <p className="breakdown">
        Allocated {allocated} g of {totalAmount} g
        {remaining < 0 ? ` — over by ${-remaining} g` : remaining > 0 ? ` — ${remaining} g left` : ''}
      </p>

      <div style={{ display: 'flex', gap: 8, justifyContent: sideActions ? 'space-between' : 'flex-end', marginTop: 16 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {onCancel ? (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          ) : null}
          <button type="button" className="btn" disabled={disabled} onClick={handleSubmit}>
            {submitLabel ?? 'Upload'}
          </button>
        </div>
        {sideActions}
      </div>
    </>
  );
};
