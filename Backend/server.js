require('dotenv').config(); // <--- ¡ESTA DEBE SER LA LÍNEA 1!
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Importar rutas
app.use('/api/alimentos', require('./routes/alimentos'));
app.use('/api/consumos', require('./routes/consumos'));
app.use('/api/auth', require('./routes/auth')); // Debes crear esta para registro/login

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));