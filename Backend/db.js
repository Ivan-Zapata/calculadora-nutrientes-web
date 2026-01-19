require('dotenv').config();
const { Pool } = require('pg'); /* Importa el paquete pg

pg es la librería oficial de PostgreSQL para Node.js

👉 Sin esto, Node no puede hablar con PostgreSQL */

/* Pool es un administrador de conexiones a la base de datos.
En vez de:abrir una conexión
cerrarla
abrir otra
cerrarla… */

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

module.exports = pool;