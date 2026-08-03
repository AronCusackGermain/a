import { useEffect, useState } from 'react';
import { createEntity, deleteEntity, listEntities, updateEntity } from './services/entitiesApi.js';
import EntityForm from './components/EntityForm.jsx';
import EntityTable from './components/EntityTable.jsx';

const moduleConfigurations = [
  {
    key: 'egresos',
    label: 'Egreso',
    labelPlural: 'Egresos',
    entity: 'egresos',
    fields: [
      { name: 'date', label: 'Fecha del documento', type: 'date', required: true },
      { name: 'amount', label: 'Monto', type: 'number', required: true },
      { name: 'category', label: 'Categoría', type: 'text' },
      { name: 'subcategory', label: 'Subcategoría', type: 'text' },
      { name: 'doc_number', label: 'Nº Documento', type: 'text' },
      { name: 'provider', label: 'Proveedor', type: 'text' },
      { name: 'en_cartola', label: 'En cartola', type: 'checkbox' },
      { name: 'comment', label: 'Comentario', type: 'textarea' },
      { name: 'backup_url', label: 'Respaldo (URL)', type: 'text' }
    ],
    columns: [
      { key: 'date', header: 'Fecha' },
      { key: 'amount', header: 'Monto', render: (item) => Number(item.amount).toFixed(2) },
      { key: 'category', header: 'Categoría' },
      { key: 'subcategory', header: 'Subcategoría' },
      { key: 'doc_number', header: 'Nº Doc' },
      { key: 'provider', header: 'Proveedor' },
      { key: 'en_cartola', header: 'En cartola', render: (item) => (item.en_cartola ? 'Sí' : 'No') },
      { key: 'comment', header: 'Comentario' },
      { key: 'backup_url', header: 'Respaldo', render: (item) => (item.backup_url ? item.backup_url : '-') }
    ]
  },
  {
    key: 'horas',
    label: 'Registro de horas',
    labelPlural: 'Registros de horas',
    entity: 'registros_horas',
    fields: [
      { name: 'date', label: 'Fecha', type: 'date', required: true },
      { name: 'hours', label: 'Nº Horas', type: 'number', required: true },
      { name: 'category', label: 'Categoría', type: 'text' },
      { name: 'subcategory', label: 'Subcategoría', type: 'text' },
      { name: 'comment', label: 'Comentario', type: 'textarea' }
    ],
    columns: [
      { key: 'date', header: 'Fecha' },
      { key: 'hours', header: 'Horas' },
      { key: 'category', header: 'Categoría' },
      { key: 'subcategory', header: 'Subcategoría' },
      { key: 'comment', header: 'Comentario' }
    ]
  },
  {
    key: 'medidores',
    label: 'Lectura de medidor',
    labelPlural: 'Lecturas de medidores',
    entity: 'lecturas_medidores',
    fields: [
      { name: 'property', label: 'Propiedad', type: 'text', required: true },
      { name: 'meter_name', label: 'Medidor', type: 'text', required: true },
      { name: 'reading_date', label: 'Fecha lectura', type: 'date', required: true },
      { name: 'value', label: 'Valor', type: 'number', required: true },
      { name: 'notes', label: 'Notas', type: 'textarea' }
    ],
    columns: [
      { key: 'property', header: 'Propiedad' },
      { key: 'meter_name', header: 'Medidor' },
      { key: 'reading_date', header: 'Fecha' },
      { key: 'value', header: 'Valor' },
      { key: 'notes', header: 'Notas' }
    ]
  },
  {
    key: 'caminos',
    label: 'Camino',
    labelPlural: 'Caminos',
    entity: 'caminos',
    fields: [
      { name: 'date', label: 'Fecha', type: 'date', required: true },
      { name: 'responsible', label: 'Responsable', type: 'text', required: true },
      { name: 'description', label: 'Descripción', type: 'textarea' }
    ],
    columns: [
      { key: 'date', header: 'Fecha' },
      { key: 'responsible', header: 'Responsable' },
      { key: 'description', header: 'Descripción' }
    ]
  },
  {
    key: 'ajustes',
    label: 'Ajuste de monto',
    labelPlural: 'Ajustes de monto',
    entity: 'ajustes_de_monto',
    fields: [
      { name: 'date', label: 'Fecha', type: 'date', required: true },
      { name: 'property', label: 'Propiedad', type: 'text', required: true },
      { name: 'amount', label: 'Monto', type: 'number', required: true },
      { name: 'concept', label: 'Concepto', type: 'text' },
      { name: 'notes', label: 'Notas', type: 'textarea' }
    ],
    columns: [
      { key: 'date', header: 'Fecha' },
      { key: 'property', header: 'Propiedad' },
      { key: 'amount', header: 'Monto' },
      { key: 'concept', header: 'Concepto' },
      { key: 'notes', header: 'Notas' }
    ]
  },
  {
    key: 'vehiculos',
    label: 'Vehículo pesado',
    labelPlural: 'Vehículos pesados',
    entity: 'vehiculos_pesados',
    fields: [
      { name: 'date', label: 'Fecha', type: 'date', required: true },
      { name: 'license_plate', label: 'Patente', type: 'text', required: true },
      { name: 'tons', label: 'Toneladas', type: 'number', required: true },
      { name: 'property', label: 'Propiedad', type: 'text', required: true },
      { name: 'notes', label: 'Notas', type: 'textarea' }
    ],
    columns: [
      { key: 'date', header: 'Fecha' },
      { key: 'license_plate', header: 'Patente' },
      { key: 'tons', header: 'Toneladas' },
      { key: 'property', header: 'Propiedad' },
      { key: 'notes', header: 'Notas' }
    ]
  },
  {
    key: 'infracciones',
    label: 'Infracción',
    labelPlural: 'Infracciones',
    entity: 'infracciones',
    fields: [
      { name: 'date', label: 'Fecha', type: 'date', required: true },
      { name: 'property', label: 'Propiedad', type: 'text', required: true },
      { name: 'concept', label: 'Concepto', type: 'text' },
      { name: 'notes', label: 'Notas', type: 'textarea' }
    ],
    columns: [
      { key: 'date', header: 'Fecha' },
      { key: 'property', header: 'Propiedad' },
      { key: 'concept', header: 'Concepto' },
      { key: 'notes', header: 'Notas' }
    ]
  },
  {
    key: 'propiedades',
    label: 'Propiedad',
    labelPlural: 'Propiedades',
    entity: 'propiedades',
    fields: [
      { name: 'number', label: 'Número', type: 'text', required: true },
      { name: 'name', label: 'Denominación', type: 'text', required: true },
      { name: 'code', label: 'Código', type: 'text' },
      { name: 'area', label: 'Área', type: 'text' },
      { name: 'street', label: 'Calle', type: 'text' },
      { name: 'square_meters', label: 'Metros cuadrados', type: 'number' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'water_actions', label: 'Acciones de agua', type: 'text' },
      { name: 'meter_series', label: 'Serie medidor', type: 'text' },
      { name: 'empalme', label: 'Empalme', type: 'text' },
      { name: 'kva_contracted', label: 'KVA contratados', type: 'number' },
      { name: 'kva_installed', label: 'KVA instalados', type: 'number' },
      { name: 'notes', label: 'Notas', type: 'textarea' }
    ],
    columns: [
      { key: 'number', header: 'Número' },
      { key: 'name', header: 'Denominación' },
      { key: 'code', header: 'Código' },
      { key: 'street', header: 'Calle' },
      { key: 'email', header: 'Email' }
    ]
  },
  {
    key: 'variables',
    label: 'Variable global',
    labelPlural: 'Variables globales',
    entity: 'variables_globales',
    fields: [
      { name: 'key', label: 'Código', type: 'text', required: true },
      { name: 'description', label: 'Descripción', type: 'text' },
      { name: 'value', label: 'Valor', type: 'text' }
    ],
    columns: [
      { key: 'key', header: 'Código' },
      { key: 'description', header: 'Descripción' },
      { key: 'value', header: 'Valor' }
    ]
  },
  {
    key: 'proveedores',
    label: 'Proveedor',
    labelPlural: 'Proveedores',
    entity: 'proveedores',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'document_number', label: 'Nº Documento', type: 'text' },
      { name: 'contact', label: 'Contacto', type: 'text' },
      { name: 'notes', label: 'Notas', type: 'textarea' }
    ],
    columns: [
      { key: 'name', header: 'Nombre' },
      { key: 'document_number', header: 'Nº Documento' },
      { key: 'contact', header: 'Contacto' },
      { key: 'notes', header: 'Notas' }
    ]
  },
  {
    key: 'pagos',
    label: 'Pago',
    labelPlural: 'Pagos',
    entity: 'pagos',
    fields: [
      { name: 'property', label: 'Propiedad', type: 'text', required: true },
      { name: 'payment_date', label: 'Fecha pago', type: 'date', required: true },
      { name: 'amount', label: 'Monto', type: 'number', required: true },
      { name: 'debt_before', label: 'Deuda antes', type: 'number' },
      { name: 'debt_after', label: 'Deuda después', type: 'number' },
      { name: 'notes', label: 'Notas', type: 'textarea' }
    ],
    columns: [
      { key: 'property', header: 'Propiedad' },
      { key: 'payment_date', header: 'Fecha pago' },
      { key: 'amount', header: 'Monto' },
      { key: 'debt_before', header: 'Deuda antes' },
      { key: 'debt_after', header: 'Deuda después' }
    ]
  },
  {
    key: 'usuarios',
    label: 'Usuario',
    labelPlural: 'Usuarios',
    entity: 'usuarios',
    fields: [
      { name: 'username', label: 'Usuario', type: 'text', required: true },
      { name: 'full_name', label: 'Nombre completo', type: 'text' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'role', label: 'Rol', type: 'text' },
      { name: 'status', label: 'Estado', type: 'text' }
    ],
    columns: [
      { key: 'username', header: 'Usuario' },
      { key: 'full_name', header: 'Nombre completo' },
      { key: 'email', header: 'Email' },
      { key: 'role', header: 'Rol' },
      { key: 'status', header: 'Estado' }
    ]
  },
  {
    key: 'apps',
    label: 'Grupo de apps',
    labelPlural: 'Grupos de apps',
    entity: 'grupos_de_apps',
    fields: [
      { name: 'name', label: 'Nombre', type: 'text', required: true },
      { name: 'description', label: 'Descripción', type: 'textarea' },
      { name: 'modules', label: 'Módulos asignados', type: 'textarea' }
    ],
    columns: [
      { key: 'name', header: 'Nombre' },
      { key: 'description', header: 'Descripción' },
      { key: 'modules', header: 'Módulos' }
    ]
  },
  {
    key: 'parametros',
    label: 'Parámetro',
    labelPlural: 'Parámetros',
    entity: 'parametros',
    fields: [
      { name: 'code', label: 'Código', type: 'text', required: true },
      { name: 'category', label: 'Categoría', type: 'text' },
      { name: 'description', label: 'Descripción', type: 'text' },
      { name: 'value', label: 'Valor', type: 'text' }
    ],
    columns: [
      { key: 'code', header: 'Código' },
      { key: 'category', header: 'Categoría' },
      { key: 'description', header: 'Descripción' },
      { key: 'value', header: 'Valor' }
    ]
  }
];

function App() {
  const [activeKey, setActiveKey] = useState('egresos');
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const activeModule = moduleConfigurations.find((module) => module.key === activeKey);

  const loadItems = async (module) => {
    if (!module) return;
    try {
      setLoading(true);
      const data = await listEntities(module.entity);
      setItems(data);
      setError('');
    } catch (err) {
      setError(`No se pudieron cargar los ${module.labelPlural.toLowerCase()}.`);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems(activeModule);
    setEditingItem(null);
  }, [activeModule]);

  const handleSave = async (payload) => {
    if (!activeModule) return;

    try {
      let saved;
      if (editingItem) {
        saved = await updateEntity(activeModule.entity, editingItem.id, payload);
        setItems((current) => current.map((item) => (item.id === saved.id ? saved : item)));
      } else {
        saved = await createEntity(activeModule.entity, payload);
        setItems((current) => [saved, ...current]);
      }
      setEditingItem(null);
      setError('');
    } catch (err) {
      setError(`Error al guardar el ${activeModule.label.toLowerCase()}.`);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  const handleDelete = async (id) => {
    if (!activeModule) return;

    try {
      await deleteEntity(activeModule.entity, id);
      setItems((current) => current.filter((item) => item.id !== id));
      setError('');
    } catch (err) {
      setError(`Error al eliminar el ${activeModule.label.toLowerCase()}.`);
    }
  };

  return (
    <div className="app-shell">
      <header>
        <div>
          <h1>Liquidaciones</h1>
          <p>Administración de mantenimiento de datos</p>
        </div>
      </header>

      <nav className="module-tabs">
        {moduleConfigurations.map((module) => (
          <button
            key={module.key}
            type="button"
            className={module.key === activeKey ? 'active' : ''}
            onClick={() => setActiveKey(module.key)}
          >
            {module.labelPlural}
          </button>
        ))}
      </nav>

      <main>
        <div className="content-grid">
          <EntityForm
            config={activeModule}
            editingItem={editingItem}
            onSave={handleSave}
            onCancel={() => setEditingItem(null)}
          />
          <div className="table-panel">
            {error && <div className="error-banner">{error}</div>}
            {loading ? (
              <div className="loading">Cargando {activeModule.labelPlural.toLowerCase()}...</div>
            ) : (
              <EntityTable
                data={items}
                config={activeModule}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
