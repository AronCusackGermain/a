import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM infractions ORDER BY date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching infractions', error);
    res.status(500).json({ error: 'Error al obtener las infracciones' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM infractions WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Infracción no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching infraction', error);
    res.status(500).json({ error: 'Error al obtener la infracción' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { date, property, concept, notes } = req.body;
    const result = await pool.query(
      `INSERT INTO infractions (date, property, concept, notes)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [date, property, concept, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating infraction', error);
    res.status(500).json({ error: 'Error al crear la infracción' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { date, property, concept, notes } = req.body;
    const result = await pool.query(
      `UPDATE infractions
       SET date = $1,
           property = $2,
           concept = $3,
           notes = $4
       WHERE id = $5
       RETURNING *`,
      [date, property, concept, notes, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Infracción no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating infraction', error);
    res.status(500).json({ error: 'Error al actualizar la infracción' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM infractions WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Infracción no encontrada' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting infraction', error);
    res.status(500).json({ error: 'Error al eliminar la infracción' });
  }
});

export default router;
