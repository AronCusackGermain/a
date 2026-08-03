import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM ajustes_de_monto ORDER BY date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching adjustments', error);
    res.status(500).json({ error: 'Error al obtener los ajustes' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM ajustes_de_monto WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Ajuste no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching adjustment', error);
    res.status(500).json({ error: 'Error al obtener el ajuste' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { date, property, amount, concept, notes } = req.body;
    const result = await pool.query(
      `INSERT INTO ajustes_de_monto (date, property, amount, concept, notes)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [date, property, amount, concept, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating adjustment', error);
    res.status(500).json({ error: 'Error al crear el ajuste' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { date, property, amount, concept, notes } = req.body;
    const result = await pool.query(
      `UPDATE ajustes_de_monto
       SET date = $1,
           property = $2,
           amount = $3,
           concept = $4,
           notes = $5
       WHERE id = $6
       RETURNING *`,
      [date, property, amount, concept, notes, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Ajuste no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating adjustment', error);
    res.status(500).json({ error: 'Error al actualizar el ajuste' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM ajustes_de_monto WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Ajuste no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting adjustment', error);
    res.status(500).json({ error: 'Error al eliminar el ajuste' });
  }
});

export default router;
