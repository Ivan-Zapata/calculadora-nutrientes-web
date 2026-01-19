const express = require('express');
const router = express.Router();
const pool = require('../db');
const authMiddleware = require('../middlewares/authMiddleware');

// Buscar alimentos (Públicos + los del usuario logueado)
router.get('/buscar', async (req, res) => {
  const { q, userId } = req.query; // userId es opcional
  try {
    const query = `
      SELECT * FROM alimentos 
      WHERE nombre ILIKE $1 
      AND (es_personalizado = FALSE OR usuario_creador_id = $2)
      LIMIT 10
    `;
    const values = [`%${q}%`, userId || null];
    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear alimento personalizado
router.post('/', authMiddleware, async (req, res) => {
  const { nombre, proteinas, carbohidratos, grasas, calorias, potasio, hierro } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO alimentos (nombre, proteinas_100g, carbohidratos_100g, grasas_100g, calorias_100g, potasio_mg, hierro_mg, usuario_creador_id, es_personalizado)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, TRUE) RETURNING *`,
      [nombre, proteinas, carbohidratos, grasas, calorias, potasio, hierro, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;