import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM properties ORDER BY number::int NULLS LAST, name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching properties', error);
    res.status(500).json({ error: 'Error al obtener las propiedades' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM properties WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Propiedad no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching property', error);
    res.status(500).json({ error: 'Error al obtener la propiedad' });
  }
});

router.post('/', async (req, res) => {
  try {
    const {
      number,
      name,
      code,
      area,
      street,
      square_meters,
      email,
      water_actions,
      meter_series,
      empalme,
      kva_contracted,
      kva_installed,
      notes
    } = req.body;
    const result = await pool.query(
      `INSERT INTO properties (number, name, code, area, street, square_meters, email, water_actions, meter_series, empalme, kva_contracted, kva_installed, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       RETURNING *`,
      [number, name, code, area, street, square_meters, email, water_actions, meter_series, empalme, kva_contracted, kva_installed, notes]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating property', error);
    res.status(500).json({ error: 'Error al crear la propiedad' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      number,
      name,
      code,
      area,
      street,
      square_meters,
      email,
      water_actions,
      meter_series,
      empalme,
      kva_contracted,
      kva_installed,
      notes
    } = req.body;
    const result = await pool.query(
      `UPDATE properties
       SET number = $1,
           name = $2,
           code = $3,
           area = $4,
           street = $5,
           square_meters = $6,
           email = $7,
           water_actions = $8,
           meter_series = $9,
           empalme = $10,
           kva_contracted = $11,
           kva_installed = $12,
           notes = $13
       WHERE id = $14
       RETURNING *`,
      [number, name, code, area, street, square_meters, email, water_actions, meter_series, empalme, kva_contracted, kva_installed, notes, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Propiedad no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating property', error);
    res.status(500).json({ error: 'Error al actualizar la propiedad' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM properties WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Propiedad no encontrada' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting property', error);
    res.status(500).json({ error: 'Error al eliminar la propiedad' });
  }
});

export default router;
