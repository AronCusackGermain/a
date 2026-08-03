import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM app_groups ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching app groups', error);
    res.status(500).json({ error: 'Error al obtener los grupos de apps' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM app_groups WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Grupo no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching app group', error);
    res.status(500).json({ error: 'Error al obtener el grupo de apps' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, description, modules } = req.body;
    const result = await pool.query(
      `INSERT INTO app_groups (name, description, modules)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, description, modules]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating app group', error);
    res.status(500).json({ error: 'Error al crear el grupo de apps' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, modules } = req.body;
    const result = await pool.query(
      `UPDATE app_groups
       SET name = $1,
           description = $2,
           modules = $3
       WHERE id = $4
       RETURNING *`,
      [name, description, modules, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Grupo no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating app group', error);
    res.status(500).json({ error: 'Error al actualizar el grupo de apps' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM app_groups WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Grupo no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting app group', error);
    res.status(500).json({ error: 'Error al eliminar el grupo de apps' });
  }
});

export default router;
