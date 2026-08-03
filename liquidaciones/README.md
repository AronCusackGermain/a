# Liquidaciones - Administraci�n de Egresos

Proyecto inicial para administrar liquidaciones con CRUD de egresos.

## Estructura

- `backend/`: API en Node.js + Express
- `frontend/`: Interfaz en React con Vite

## Backend

1. Copiar `backend/.env.example` a `backend/.env` y ajustar las variables de conexión si es necesario.
   - Puedes usar `DATABASE_URL` o los valores separados `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` y `DB_SSL`.
2. Crear la tabla ejecutando `backend/src/sql/schema.sql` en PostgreSQL.
3. Instalar dependencias:
   ```bash
   cd backend
   npm install
   ```
4. Iniciar el servidor:
   ```bash
   npm run dev
   ```

La API queda disponible en `http://localhost:4000/api/expenses`.

## Frontend

1. Instalar dependencias:
   ```bash
   cd frontend
   npm install
   ```
2. Iniciar la aplicaci�n:
   ```bash
   npm run dev
   ```

La UI queda disponible en `http://localhost:5173`.

## Funcionalidad

- Listar egresos
- Crear egresos
- Editar egresos
- Eliminar egresos
- Registrar horas
- Editar registros de horas
- Eliminar registros de horas
- Lecturas de medidores
- Caminos
- Ajustes de monto
- Vehículos pesados
- Infracciones
- Administración de propiedades
- Variables globales
- Proveedores
- Pagos de deuda
- Usuarios
- Grupos de apps y asignación de módulos
- Parámetros del sistema

## Notas

Este proyecto es un punto de partida para el m�dulo de egresos. En pr�ximas iteraciones se agregar�n m�s entidades y la integraci�n con IA.
