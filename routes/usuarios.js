const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET - listar usuarios
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM usuarios');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al obtener usuarios');
  }
});

// POST - crear usuario
router.post('/', async (req, res) => {
  const { nombre, email } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO usuarios (nombre, email) VALUES ($1, $2) RETURNING *',
      [nombre, email]
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al crear usuario');
  }
});

// PUT - actualizar usuario
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { nombre, email } = req.body;

  try {
    await pool.query(
      'UPDATE usuarios SET nombre=$1, email=$2 WHERE id=$3',
      [nombre, email, id]
    );
    res.send('Usuario actualizado');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al actualizar');
  }
});

// DELETE - eliminar usuario
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM usuarios WHERE id=$1', [id]);
    res.send('Usuario eliminado');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error al eliminar');
  }
});

module.exports = router;