import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM parameters ORDER BY category, code');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching parameters', error);
    res.status(500).json({ error: 'Error al obtener los parámetros' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM parameters WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Parámetro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching parameter', error);
    res.status(500).json({ error: 'Error al obtener el parámetro' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { code, category, description, value } = req.body;
    const result = await pool.query(
      `INSERT INTO parameters (code, category, description, value)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [code, category, description, value]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating parameter', error);
    res.status(500).json({ error: 'Error al crear el parámetro' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { code, category, description, value } = req.body;
    const result = await pool.query(
      `UPDATE parameters
       SET code = $1,
           category = $2,
           description = $3,
           value = $4
       WHERE id = $5
       RETURNING *`,
      [code, category, description, value, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Parámetro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating parameter', error);
    res.status(500).json({ error: 'Error al actualizar el parámetro' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM parameters WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Parámetro no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting parameter', error);
    res.status(500).json({ error: 'Error al eliminar el parámetro' });
  }
});

export default router;
