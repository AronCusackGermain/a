import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM providers ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching providers', error);
    res.status(500).json({ error: 'Error al obtener los proveedores' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM providers WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching provider', error);
    res.status(500).json({ error: 'Error al obtener el proveedor' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, document_number, contact, notes } = req.body;
    const result = await pool.query(
      `INSERT INTO providers (name, document_number, contact, notes)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, document_number, contact, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating provider', error);
    res.status(500).json({ error: 'Error al crear el proveedor' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, document_number, contact, notes } = req.body;
    const result = await pool.query(
      `UPDATE providers
       SET name = $1,
           document_number = $2,
           contact = $3,
           notes = $4
       WHERE id = $5
       RETURNING *`,
      [name, document_number, contact, notes, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating provider', error);
    res.status(500).json({ error: 'Error al actualizar el proveedor' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM providers WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting provider', error);
    res.status(500).json({ error: 'Error al eliminar el proveedor' });
  }
});

export default router;
