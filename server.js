const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require('path');
const pool = require('./db'); // conexión a PostgreSQL

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir frontend (IMPORTANTE para Render)
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal (ahora sí muestra tu HTML)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Crear tabla automáticamente si no existe
const crearTabla = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100),
        email VARCHAR(100)
      );
    `);
    console.log('✅ Tabla usuarios lista');
  } catch (error) {
    console.error('❌ Error creando tabla:', error);
  }
};

crearTabla();

// Rutas CRUD
const usuariosRoutes = require('./routes/usuarios');
app.use('/usuarios', usuariosRoutes);

// Puerto dinámico (Render usa esto)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});