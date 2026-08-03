export default function EntityTable({ data, config, onEdit, onDelete }) {
  return (
    <section className="expense-table">
      <h2>{config.labelPlural}</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              {config.columns.map((column) => (
                <th key={column.key}>{column.header}</th>
              ))}
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={config.columns.length + 1}>No hay registros</td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id}>
                  {config.columns.map((column) => (
                    <td key={column.key}>{column.render ? column.render(item) : item[column.key] ?? '-'}</td>
                  ))}
                  <td className="actions">
                    <button type="button" onClick={() => onEdit(item)}>
                      Editar
                    </button>
                    <button type="button" className="danger" onClick={() => onDelete(item.id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
