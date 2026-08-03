function formatPeriod(dateValue) {
  if (!dateValue) return '-';
  const date = new Date(dateValue);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${month}/${year}`;
}

export default function HoursTable({ hours, onEdit, onDelete }) {
  return (
    <section className="expense-table">
      <h2>Registro de horas</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Periodo</th>
              <th>Nº Horas</th>
              <th>Categoría</th>
              <th>Subcategoría</th>
              <th>Comentario</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {hours.length === 0 ? (
              <tr>
                <td colSpan="6">No hay registros de horas</td>
              </tr>
            ) : (
              hours.map((record) => (
                <tr key={record.id}>
                  <td>{formatPeriod(record.date)}</td>
                  <td>{Number(record.hours).toFixed(2)}</td>
                  <td>{record.category}</td>
                  <td>{record.subcategory}</td>
                  <td>{record.comment}</td>
                  <td className="actions">
                    <button type="button" onClick={() => onEdit(record)}>
                      Editar
                    </button>
                    <button type="button" className="danger" onClick={() => onDelete(record.id)}>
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
