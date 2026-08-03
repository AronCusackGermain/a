import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM caminos ORDER BY date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching caminos', error);
    res.status(500).json({ error: 'Error al obtener los caminos' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM caminos WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching camino', error);
    res.status(500).json({ error: 'Error al obtener el camino' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { date, responsible, description } = req.body;
    const result = await pool.query(
      `INSERT INTO caminos (date, responsible, description)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [date, responsible, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating camino', error);
    res.status(500).json({ error: 'Error al crear el camino' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { date, responsible, description } = req.body;
    const result = await pool.query(
      `UPDATE caminos
       SET date = $1,
           responsible = $2,
           description = $3
       WHERE id = $4
       RETURNING *`,
      [date, responsible, description, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating camino', error);
    res.status(500).json({ error: 'Error al actualizar el camino' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM caminos WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting camino', error);
    res.status(500).json({ error: 'Error al eliminar el camino' });
  }
});

export default router;
