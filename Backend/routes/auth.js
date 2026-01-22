const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// --- RUTA DE REGISTRO ---
router.post('/register', async (req, res) => {
  const { nombre, email, password } = req.body;
  try {
    console.log("Register attempt for email:", email, "password:", password ? "yes" : "no");

    // 1. Normalizar email a minúscula
    const emailLower = email.toLowerCase();
    console.log("Email normalized:", emailLower);

    // 2. Encriptar contraseña
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);
    console.log("Hash generated:", password_hash);

    // 3. Insertar en la base de datos
    const newUser = await pool.query(
      "INSERT INTO usuarios (nombre, email, password_hash) VALUES ($1, $2, $3) RETURNING id, nombre, email",
      [nombre, emailLower, password_hash]
    );

    console.log("User inserted:", newUser.rows[0]);
    res.json({ ...newUser.rows[0], email: emailLower }); // Asegurar que se devuelve el email en minúscula
  } catch (err) {
    console.error("Error en registro:", err.message);
    res.status(500).json({ msg: "Error al registrar usuario", error: err.message });
  }
});

// --- RUTA DE LOGIN ---
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    console.log("Login attempt for email:", email);
    console.log("Password provided:", password ? "yes" : "no");

    // 1. Normalizar email a minúscula
    const emailLower = email.toLowerCase();
    console.log("Email normalized:", emailLower);

    // 2. Verificar si el usuario existe
    const result = await pool.query("SELECT * FROM usuarios WHERE email = $1", [emailLower]);
    const user = result.rows[0];
    console.log("User found:", user ? "yes" : "no");

    if (!user) {
      return res.status(400).json({ msg: "El correo electrónico no está registrado" });
    }

    // 3. Comparar la contraseña
    console.log("Stored hash:", user.password_hash);
    const validPassword = await bcrypt.compare(password, user.password_hash);
    console.log("Password valid:", validPassword);
    if (!validPassword) {
      return res.status(400).json({ msg: "Contraseña incorrecta" });
    }

    // 4. Crear el Token
    console.log("JWT_SECRET exists:", !!process.env.JWT_SECRET);
    if (!process.env.JWT_SECRET) {
      console.error("ERROR: No se encontró JWT_SECRET en el archivo .env");
      return res.status(500).json({ msg: "Error de configuración en el servidor" });
    }

    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    console.log("Token generated:", token ? "yes" : "no");

    const responseData = {
      token,
      user: { id: user.id, nombre: user.nombre, email: emailLower }
    };
    console.log("Response data:", responseData);
    // 5. Responder al frontend
    res.json(responseData);

  } catch (err) {
    console.error("ERROR EN LOGIN:", err.message);
    res.status(500).json({ msg: "Error interno del servidor", error: err.message });
  }
});

module.exports = router; // <--- ¡Esto es vital!