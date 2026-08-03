import { useEffect, useState } from 'react';

export default function EntityForm({ config, onSave, editingItem, onCancel }) {
  const initialValues = config.fields.reduce((acc, field) => {
    acc[field.name] = field.default ?? '';
    return acc;
  }, {});

  const [model, setModel] = useState(initialValues);

  useEffect(() => {
    if (editingItem) {
      setModel(config.fields.reduce((acc, field) => {
        acc[field.name] = editingItem[field.name] != null ? editingItem[field.name] : field.default ?? '';
        return acc;
      }, {}));
    } else {
      setModel(initialValues);
    }
  }, [editingItem, config.fields]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setModel((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = config.fields.reduce((acc, field) => {
      const value = model[field.name];
      acc[field.name] = field.type === 'number' ? Number(value || 0) : value;
      return acc;
    }, {});
    onSave(payload);
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <h2>{editingItem ? `Editar ${config.label}` : `Nuevo ${config.label}`}</h2>
      {config.fields.map((field) => (
        <label key={field.name}>
          {field.label}
          {field.type === 'textarea' ? (
            <textarea
              name={field.name}
              value={model[field.name] ?? ''}
              onChange={handleChange}
              rows={3}
            />
          ) : field.type === 'checkbox' ? (
            <div className="checkbox-row">
              <input
                type="checkbox"
                name={field.name}
                checked={Boolean(model[field.name])}
                onChange={handleChange}
              />
              <span>{field.helpText ?? ''}</span>
            </div>
          ) : (
            <input
              type={field.type || 'text'}
              name={field.name}
              value={model[field.name] ?? ''}
              onChange={handleChange}
              step={field.type === 'number' ? '0.01' : undefined}
              required={field.required ?? false}
            />
          )}
        </label>
      ))}
      <div className="form-actions">
        <button type="submit">Guardar</button>
        {editingItem && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
