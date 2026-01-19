const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- RUTA DE REGISTRO ---
router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body;
  try {
    // 1. Encriptar contraseña
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // 2. Insertar en la base de datos
    const newUser = await pool.query(
      "INSERT INTO usuarios (nombre, email, password_hash) VALUES ($1, $2, $3) RETURNING id, nombre, email",
      [nombre, email, password_hash]
    );

    res.json(newUser.rows[0]);
  } catch (err) {
    console.error("Error en registro:", err.message);
    res.status(500).json({ msg: "Error al registrar usuario", error: err.message });
  }
});

// --- RUTA DE LOGIN ---
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    // 1. Verificar si el usuario existe
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [email]);
    const user = result.rows[0];

    if (!user) {
      return res.status(400).json({ msg: "El correo electrónico no está registrado" });
    }

    // 2. Comparar la contraseña
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(400).json({ msg: "Contraseña incorrecta" });
    }

    // 3. Crear el Token
    if (!process.env.JWT_SECRET) {
      console.error("ERROR: No se encontró JWT_SECRET en el archivo .env");
      return res.status(500).json({ msg: "Error de configuración en el servidor" });
    }

    const token = jwt.sign(
      { id: user.id }, 
      process.env.JWT_SECRET, 
      { expiresIn: '24h' }
    );

    // 4. Responder al frontend
    res.json({
      token,
      user: { id: user.id, nombre: user.nombre, email: user.email }
    });

  } catch (err) {
    console.error("ERROR EN LOGIN:", err.message);
    res.status(500).json({ msg: "Error interno del servidor", error: err.message });
  }
});

module.exports = router; // <--- ¡Esto es vital!