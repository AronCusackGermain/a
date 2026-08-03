import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import expenseRoutes from './routes/expenses.js';
import hourRoutes from './routes/hours.js';
import meterReadingRoutes from './routes/meterReadings.js';
import caminoRoutes from './routes/caminos.js';
import adjustmentRoutes from './routes/adjustments.js';
import heavyVehicleRoutes from './routes/heavyVehicles.js';
import infractionRoutes from './routes/infractions.js';
import propertyRoutes from './routes/properties.js';
import globalVariableRoutes from './routes/globalVariables.js';
import providerRoutes from './routes/providers.js';
import paymentRoutes from './routes/payments.js';
import userRoutes from './routes/users.js';
import appGroupRoutes from './routes/appGroups.js';
import parameterRoutes from './routes/parameters.js';

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:5173' }));
app.use(express.json());
app.use('/api/egresos', expenseRoutes);
app.use('/api/registros_horas', hourRoutes);
app.use('/api/lecturas_medidores', meterReadingRoutes);
app.use('/api/caminos', caminoRoutes);
app.use('/api/ajustes_de_monto', adjustmentRoutes);
app.use('/api/vehiculos_pesados', heavyVehicleRoutes);
app.use('/api/infracciones', infractionRoutes);
app.use('/api/propiedades', propertyRoutes);
app.use('/api/variables_globales', globalVariableRoutes);
app.use('/api/proveedores', providerRoutes);
app.use('/api/pagos', paymentRoutes);
app.use('/api/usuarios', userRoutes);
app.use('/api/grupos_de_apps', appGroupRoutes);
app.use('/api/parametros', parameterRoutes);

app.get('/', (req, res) => {
  res.send('Liquidaciones backend');
});

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
