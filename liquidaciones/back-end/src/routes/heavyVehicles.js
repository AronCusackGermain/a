import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM vehiculos_pesados ORDER BY date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching heavy vehicles', error);
    res.status(500).json({ error: 'Error al obtener los registros de vehículos pesados' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM vehiculos_pesados WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching heavy vehicle record', error);
    res.status(500).json({ error: 'Error al obtener el registro de vehículo pesado' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { date, license_plate, tons, property, notes } = req.body;
    const result = await pool.query(
      `INSERT INTO vehiculos_pesados (date, license_plate, tons, property, notes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [date, license_plate, tons, property, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating heavy vehicle record', error);
    res.status(500).json({ error: 'Error al crear el registro de vehículo pesado' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { date, license_plate, tons, property, notes } = req.body;
    const result = await pool.query(
      `UPDATE vehiculos_pesados
       SET date = $1,
           license_plate = $2,
           tons = $3,
           property = $4,
           notes = $5
       WHERE id = $6
       RETURNING *`,
      [date, license_plate, tons, property, notes, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating heavy vehicle record', error);
    res.status(500).json({ error: 'Error al actualizar el registro de vehículo pesado' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM vehiculos_pesados WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting heavy vehicle record', error);
    res.status(500).json({ error: 'Error al eliminar el registro de vehículo pesado' });
  }
});

export default router;
