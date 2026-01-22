require('dotenv').config();
const pool = require('./db');

// Datos de alimentos (copia del JSON data.js)
const alimentos = [
  { nombre: 'Manzana', calorias_100g: 52, proteinas_100g: 0.3, grasas_100g: 0.2, carbohidratos_100g: 14, potasio_mg: 107, hierro_mg: 0.1 },
  { nombre: 'Plátano', calorias_100g: 89, proteinas_100g: 1.1, grasas_100g: 0.3, carbohidratos_100g: 23, potasio_mg: 358, hierro_mg: 0.3 },
  { nombre: 'Naranja', calorias_100g: 49, proteinas_100g: 0.9, grasas_100g: 0.1, carbohidratos_100g: 12, potasio_mg: 181, hierro_mg: 0.1 },
  { nombre: 'Pera', calorias_100g: 57, proteinas_100g: 0.4, grasas_100g: 0.1, carbohidratos_100g: 15, potasio_mg: 116, hierro_mg: 0.2 },
  { nombre: 'Pollo asado', calorias_100g: 165, proteinas_100g: 31, grasas_100g: 3.6, carbohidratos_100g: 0, potasio_mg: 256, hierro_mg: 1.3 },
  { nombre: 'Pescado (salmón)', calorias_100g: 206, proteinas_100g: 22, grasas_100g: 12, carbohidratos_100g: 0, potasio_mg: 363, hierro_mg: 0.6 },
  { nombre: 'Arroz cocido', calorias_100g: 130, proteinas_100g: 2.7, grasas_100g: 0.3, carbohidratos_100g: 28, potasio_mg: 35, hierro_mg: 0.2 },
  { nombre: 'Pasta cocida', calorias_100g: 157, proteinas_100g: 5.8, grasas_100g: 0.9, carbohidratos_100g: 31, potasio_mg: 44, hierro_mg: 1.2 },
  { nombre: 'Pan integral', calorias_100g: 247, proteinas_100g: 9, grasas_100g: 2.5, carbohidratos_100g: 41, potasio_mg: 188, hierro_mg: 2.7 },
  { nombre: 'Leche entera', calorias_100g: 61, proteinas_100g: 3.3, grasas_100g: 3.3, carbohidratos_100g: 4.8, potasio_mg: 146, hierro_mg: 0.1 },
  // Agrega más alimentos del JSON aquí...
];

const populate = async () => {
  try {
    for (const alimento of alimentos) {
      await pool.query(
        "INSERT INTO alimentos (nombre, calorias_100g, proteinas_100g, grasas_100g, carbohidratos_100g, potasio_mg, hierro_mg, es_personalizado) VALUES ($1, $2, $3, $4, $5, $6, $7, FALSE)",
        [alimento.nombre, alimento.calorias_100g, alimento.proteinas_100g, alimento.grasas_100g, alimento.carbohidratos_100g, alimento.potasio_mg, alimento.hierro_mg]
      );
    }
    console.log('Alimentos insertados exitosamente');
  } catch (err) {
    console.error('Error insertando alimentos:', err);
  } finally {
    pool.end();
  }
};

populate();