import { useEffect, useState } from 'react';

const defaultModel = {
  date: new Date().toISOString().slice(0, 10),
  amount: '',
  category: '',
  subcategory: '',
  doc_number: '',
  provider: '',
  en_cartola: false,
  comment: '',
  backup_url: ''
};

export default function ExpenseForm({ onSave, editingExpense, onCancel }) {
  const [model, setModel] = useState(defaultModel);

  useEffect(() => {
    if (editingExpense) {
      setModel({
        date: editingExpense.date?.slice(0, 10) ?? defaultModel.date,
        amount: editingExpense.amount ?? '',
        category: editingExpense.category ?? '',
        subcategory: editingExpense.subcategory ?? '',
        doc_number: editingExpense.doc_number ?? '',
        provider: editingExpense.provider ?? '',
        en_cartola: editingExpense.en_cartola ?? false,
        comment: editingExpense.comment ?? '',
        backup_url: editingExpense.backup_url ?? ''
      });
    } else {
      setModel(defaultModel);
    }
  }, [editingExpense]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setModel((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = {
      ...model,
      amount: Number(model.amount),
      en_cartola: Boolean(model.en_cartola)
    };
    onSave(data);
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>{editingExpense ? 'Editar egreso' : 'Nuevo egreso'}</h2>

      <label>
        Fecha del documento
        <input type="date" name="date" value={model.date} onChange={handleChange} required />
      </label>

      <label>
        Monto
        <input type="number" name="amount" value={model.amount} onChange={handleChange} step="0.01" min="0" required />
      </label>

      <label>
        Categoría
        <input type="text" name="category" value={model.category} onChange={handleChange} />
      </label>

      <label>
        Subcategoría
        <input type="text" name="subcategory" value={model.subcategory} onChange={handleChange} />
      </label>

      <label>
        Nº Documento
        <input type="text" name="doc_number" value={model.doc_number} onChange={handleChange} />
      </label>

      <label>
        Proveedor
        <input type="text" name="provider" value={model.provider} onChange={handleChange} />
      </label>

      <label className="checkbox-label">
        <input type="checkbox" name="en_cartola" checked={model.en_cartola} onChange={handleChange} />
        En cartola
      </label>

      <label>
        Comentario
        <textarea name="comment" value={model.comment} onChange={handleChange} rows="3" />
      </label>

      <label>
        Respaldo (URL)
        <input type="url" name="backup_url" value={model.backup_url} onChange={handleChange} />
      </label>

      <div className="form-actions">
        <button type="submit">Guardar</button>
        {editingExpense && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
