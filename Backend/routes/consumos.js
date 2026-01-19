const express = require('express');
const router = express.Router();
const pool = require('../db');
const authMiddleware = require('../middlewares/authMiddleware');

// Guardar un consumo
router.post('/', authMiddleware, async (req, res) => {
  const { alimento_id, cantidad_gramos, fecha } = req.body;
  try {
    await pool.query(
      'INSERT INTO consumos (usuario_id, alimento_id, cantidad_gramos, fecha_consumo) VALUES ($1, $2, $3, $4)',
      [req.user.id, alimento_id, cantidad_gramos, fecha || new Date()]
    );
    res.json({ message: "Consumo guardado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener historial por fecha
router.get('/historial', authMiddleware, async (req, res) => {
  const { fecha } = req.query; // Ejemplo: '2023-10-25'
  try {
    const result = await pool.query(
      `SELECT c.id, a.nombre, c.cantidad_gramos, a.proteinas_100g, a.carbohidratos_100g, a.grasas_100g, a.calorias_100g
       FROM consumos c
       JOIN alimentos a ON c.alimento_id = a.id
       WHERE c.usuario_id = $1 AND c.fecha_consumo = $2`,
      [req.user.id, fecha]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener lo consumido en una fecha específica
router.get('/historial', authMiddleware, async (req, res) => {
  const { fecha } = req.query; // Esperamos algo como '2023-12-30'
  try {
    const result = await pool.query(
      `SELECT c.id as consumo_id, c.cantidad_gramos, 
              a.id, a.nombre, a.proteinas_100g, a.carbohidratos_100g, 
              a.grasas_100g, a.calorias_100g, a.potasio_mg, a.hierro_mg
       FROM consumos c
       JOIN alimentos a ON c.alimento_id = a.id
       WHERE c.usuario_id = $1 AND c.fecha_consumo = $2`,
      [req.user.id, fecha]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error al obtener el historial" });
  }
});

module.exports = router;