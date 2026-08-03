import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM global_variables ORDER BY key');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching global variables', error);
    res.status(500).json({ error: 'Error al obtener las variables globales' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM global_variables WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Variable no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching global variable', error);
    res.status(500).json({ error: 'Error al obtener la variable global' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { key, description, value } = req.body;
    const result = await pool.query(
      `INSERT INTO global_variables (key, description, value)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [key, description, value]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating global variable', error);
    res.status(500).json({ error: 'Error al crear la variable global' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { key, description, value } = req.body;
    const result = await pool.query(
      `UPDATE global_variables
       SET key = $1,
           description = $2,
           value = $3
       WHERE id = $4
       RETURNING *`,
      [key, description, value, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Variable no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating global variable', error);
    res.status(500).json({ error: 'Error al actualizar la variable global' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM global_variables WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Variable no encontrada' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting global variable', error);
    res.status(500).json({ error: 'Error al eliminar la variable global' });
  }
});

export default router;
