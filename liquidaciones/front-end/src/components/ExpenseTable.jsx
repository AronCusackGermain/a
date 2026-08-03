export default function ExpenseTable({ expenses, onEdit, onDelete }) {
  return (
    <section className="expense-table">
      <h2>Lista de Egresos</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Monto</th>
              <th>Categoría</th>
              <th>Subcategoría</th>
              <th>Nº Doc</th>
              <th>Proveedor</th>
              <th>En cartola</th>
              <th>Comentario</th>
              <th>Respaldo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {expenses.length === 0 ? (
              <tr>
                <td colSpan="10">No hay egresos registrados</td>
              </tr>
            ) : (
              expenses.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.date?.slice(0, 10)}</td>
                  <td>{Number(expense.amount).toFixed(2)}</td>
                  <td>{expense.category}</td>
                  <td>{expense.subcategory}</td>
                  <td>{expense.doc_number}</td>
                  <td>{expense.provider}</td>
                  <td>{expense.en_cartola ? 'Sí' : 'No'}</td>
                  <td>{expense.comment}</td>
                  <td>
                    {expense.backup_url ? (
                      <a href={expense.backup_url} target="_blank" rel="noreferrer">
                        Ver
                      </a>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="actions">
                    <button type="button" onClick={() => onEdit(expense)}>
                      Editar
                    </button>
                    <button type="button" className="danger" onClick={() => onDelete(expense.id)}>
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
