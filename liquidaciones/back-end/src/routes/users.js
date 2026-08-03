import express from 'express';
import pool from '../db.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, username, full_name, email, role, status, created_at FROM users ORDER BY username');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching users', error);
    res.status(500).json({ error: 'Error al obtener los usuarios' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT id, username, full_name, email, role, status, created_at FROM users WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching user', error);
    res.status(500).json({ error: 'Error al obtener el usuario' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { username, full_name, email, role, status } = req.body;
    const result = await pool.query(
      `INSERT INTO users (username, full_name, email, role, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, username, full_name, email, role, status, created_at`,
      [username, full_name, email, role, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating user', error);
    res.status(500).json({ error: 'Error al crear el usuario' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { username, full_name, email, role, status } = req.body;
    const result = await pool.query(
      `UPDATE users
       SET username = $1,
           full_name = $2,
           email = $3,
           role = $4,
           status = $5
       WHERE id = $6
       RETURNING id, username, full_name, email, role, status, created_at`,
      [username, full_name, email, role, status, id]
    );
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating user', error);
    res.status(500).json({ error: 'Error al actualizar el usuario' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    console.error('Error deleting user', error);
    res.status(500).json({ error: 'Error al eliminar el usuario' });
  }
});

export default router;
