import express from 'express';
import pool from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM registros_horas ORDER BY date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching hours', error);
    res.status(500).json({ error: 'Error al obtener el registro de horas' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM registros_horas WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching hour record', error);
    res.status(500).json({ error: 'Error al obtener el registro de horas' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { date, hours, category, subcategory, comment } = req.body;
    const result = await pool.query(
      `INSERT INTO registros_horas (date, hours, category, subcategory, comment)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [date, hours, category, subcategory, comment]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating hour record', error);
    res.status(500).json({ error: 'Error al crear el registro de horas' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { date, hours, category, subcategory, comment } = req.body;
    const result = await pool.query(
      `UPDATE registros_horas
       SET date = $1,
           hours = $2,
           category = $3,
           subcategory = $4,
           comment = $5
       WHERE id = $6
       RETURNING *`,
      [date, hours, category, subcategory, comment, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating hour record', error);
    res.status(500).json({ error: 'Error al actualizar el registro de horas' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM registros_horas WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Registro no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting hour record', error);
    res.status(500).json({ error: 'Error al eliminar el registro de horas' });
  }
});

export default router;
