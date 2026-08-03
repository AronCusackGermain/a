import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM payments ORDER BY payment_date DESC, id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching payments', error);
    res.status(500).json({ error: 'Error al obtener los pagos' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM payments WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching payment', error);
    res.status(500).json({ error: 'Error al obtener el pago' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { property, payment_date, amount, debt_before, debt_after, notes } = req.body;
    const result = await pool.query(
      `INSERT INTO payments (property, payment_date, amount, debt_before, debt_after, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [property, payment_date, amount, debt_before, debt_after, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating payment', error);
    res.status(500).json({ error: 'Error al crear el pago' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { property, payment_date, amount, debt_before, debt_after, notes } = req.body;
    const result = await pool.query(
      `UPDATE payments
       SET property = $1,
           payment_date = $2,
           amount = $3,
           debt_before = $4,
           debt_after = $5,
           notes = $6
       WHERE id = $7
       RETURNING *`,
      [property, payment_date, amount, debt_before, debt_after, notes, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating payment', error);
    res.status(500).json({ error: 'Error al actualizar el pago' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM payments WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Pago no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting payment', error);
    res.status(500).json({ error: 'Error al eliminar el pago' });
  }
});

export default router;
