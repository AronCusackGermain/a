import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM egresos ORDER BY date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching expenses', error);
    res.status(500).json({ error: 'Error al obtener egresos' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM egresos WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Egreso no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching expense', error);
    res.status(500).json({ error: 'Error al obtener el egreso' });
  }
});

router.post('/', async (req, res) => {
  try {
    const {
      date,
      amount,
      category,
      subcategory,
      doc_number,
      provider,
      en_cartola,
      comment,
      backup_url
    } = req.body;

    const result = await pool.query(
      `INSERT INTO egresos (date, amount, category, subcategory, doc_number, provider, en_cartola, comment, backup_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [date, amount, category, subcategory, doc_number, provider, en_cartola, comment, backup_url]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating expense', error);
    res.status(500).json({ error: 'Error al crear el egreso' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      date,
      amount,
      category,
      subcategory,
      doc_number,
      provider,
      en_cartola,
      comment,
      backup_url
    } = req.body;

    const result = await pool.query(
      `UPDATE egresos
       SET date = $1,
           amount = $2,
           category = $3,
           subcategory = $4,
           doc_number = $5,
           provider = $6,
           en_cartola = $7,
           comment = $8,
           backup_url = $9
       WHERE id = $10
       RETURNING *`,
      [date, amount, category, subcategory, doc_number, provider, en_cartola, comment, backup_url, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Egreso no encontrado' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating expense', error);
    res.status(500).json({ error: 'Error al actualizar el egreso' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM egresos WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Egreso no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting expense', error);
    res.status(500).json({ error: 'Error al eliminar el egreso' });
  }
});

export default router;
