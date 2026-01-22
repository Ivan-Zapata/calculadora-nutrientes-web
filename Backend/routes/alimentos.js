const express = require('express');
const router = express.Router();
const pool = require('../db');

// Obtener todos los alimentos públicos
router.get('/', async (req, res) => {
  console.log("GET /api/alimentos llamado");
  try {
    const result = await pool.query("SELECT * FROM alimentos ORDER BY nombre");
    console.log("Alimentos encontrados:", result.rows.length);
    res.json(result.rows);
  } catch (err) {
    console.error("Error al obtener alimentos:", err.message);
    res.status(500).json({ msg: "Error interno del servidor" });
  }
});

module.exports = router;