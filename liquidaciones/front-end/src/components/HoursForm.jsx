import { useEffect, useState } from 'react';

const defaultModel = {
  date: new Date().toISOString().slice(0, 10),
  hours: '',
  category: '',
  subcategory: '',
  comment: ''
};

export default function HoursForm({ onSave, editingHour, onCancel }) {
  const [model, setModel] = useState(defaultModel);

  useEffect(() => {
    if (editingHour) {
      setModel({
        date: editingHour.date?.slice(0, 10) ?? defaultModel.date,
        hours: editingHour.hours ?? '',
        category: editingHour.category ?? '',
        subcategory: editingHour.subcategory ?? '',
        comment: editingHour.comment ?? ''
      });
    } else {
      setModel(defaultModel);
    }
  }, [editingHour]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setModel((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = {
      ...model,
      hours: Number(model.hours)
    };
    onSave(data);
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>{editingHour ? 'Editar registro de horas' : 'Nuevo registro de horas'}</h2>

      <label>
        Fecha
        <input type="date" name="date" value={model.date} onChange={handleChange} required />
      </label>

      <label>
        Nº Horas
        <input type="number" name="hours" value={model.hours} onChange={handleChange} step="0.25" min="0" required />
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
        Comentario
        <textarea name="comment" value={model.comment} onChange={handleChange} rows="3" />
      </label>

      <div className="form-actions">
        <button type="submit">Guardar</button>
        {editingHour && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
