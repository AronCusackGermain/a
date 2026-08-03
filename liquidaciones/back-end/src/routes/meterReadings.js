import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM lecturas_medidores ORDER BY reading_date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching meter readings', error);
    res.status(500).json({ error: 'Error al obtener las lecturas de medidores' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM lecturas_medidores WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Lectura no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching meter reading', error);
    res.status(500).json({ error: 'Error al obtener la lectura de medidor' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { property, meter_name, reading_date, value, notes } = req.body;
    const result = await pool.query(
      `INSERT INTO lecturas_medidores (property, meter_name, reading_date, value, notes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [property, meter_name, reading_date, value, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating meter reading', error);
    res.status(500).json({ error: 'Error al crear la lectura de medidor' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { property, meter_name, reading_date, value, notes } = req.body;
    const result = await pool.query(
      `UPDATE lecturas_medidores
       SET property = $1,
           meter_name = $2,
           reading_date = $3,
           value = $4,
           notes = $5
       WHERE id = $6
       RETURNING *`,
      [property, meter_name, reading_date, value, notes, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Lectura no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating meter reading', error);
    res.status(500).json({ error: 'Error al actualizar la lectura de medidor' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM lecturas_medidores WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Lectura no encontrada' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting meter reading', error);
    res.status(500).json({ error: 'Error al eliminar la lectura de medidor' });
  }
});

export default router;
