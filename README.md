# Calculadora de Nutrientes Aplicación Web Full-Stack

Aplicación web para el seguimiento y análisis de consumo nutricional. Permite a los usuarios buscar alimentos, calcular macros y micronutrientes, establecer metas personalizadas y guardar el historial de consumo.

## Características

### Funcionalidades Principales
- 🔍 Búsqueda en tiempo real de alimentos con autocompletado
- 📊 Cálculo automático de proteínas, carbohidratos, grasas, potasio y hierro
- 🎯 Metas nutricionales personalizadas (proteínas)
- 📈 Gráficos visuales de distribución de macronutrientes
- 📅 Historial de consumo por fecha
- 📤 Exportación de datos a CSV y PDF
- 📊 Comparación con días anteriores
- 🌙 Modo oscuro/claro
- 📱 Diseño responsive móvil

### Usuarios
- **Invitados**: Pueden usar la calculadora sin registro (datos temporales)
- **Registrados**: Acceso a historial persistente en servidor y guardado de datos

## Tecnologías

### Frontend
- React 19
- Vite
- Recharts (gráficos)
- CSS Modules
- Fetch API

### Backend
- Node.js
- Express
- MongoDB
- JWT (autenticación)
- REST API

## Requisitos Previos

- Node.js (v18 o superior)
- MongoDB (local o MongoDB Atlas)
- npm o yarn

## Instalación

### 1. Clonar el repositorio
\`\`\`bash
git clone https://github.com/tu-usuario/calculadora-nutrientes.git
cd calculadora-nutrientes
\`\`\`

### 2. Configurar Backend
\`\`\`bash
cd Backend
npm install
\`\`\`

Crear archivo \`.env\` en la carpeta Backend:
\`\`\`env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutricion
JWT_SECRET=tu_secreto_jwt_aqui
\`\`\`

### 3. Configurar Frontend
\`\`\`bash
cd ../Frontend
npm install
\`\`\`

El frontend ya está configurado para conectar a \`http://localhost:5000/api\`

### 4. Iniciar la aplicación

**Terminal 1 - Backend:**
\`\`\`bash
cd Backend
npm start
\`\`\`

**Terminal 2 - Frontend:**
\`\`\`bash
cd Frontend
npm run dev
\`\`\`

La aplicación estará disponible en \`http://localhost:5173\`

## Estructura del Proyecto

\`\`\`
pro1/
├── Backend/
│   ├── db.js              # Conexión a MongoDB
│   ├── middlewares/        # Middleware de autenticación
│   ├── routes/            # Rutas de la API
│   ├── server.js          # Servidor Express
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── componentes/
│   │   │   ├── Auth.jsx                   # Componente de autenticación
│   │   │   └── CalculadoraNutricional.jsx # Componente principal
│   │   ├── JSON/
│   │   │   └── data.json                 # Datos de alimentos iniciales
│   │   ├── api.js                       # Configuración de API (Fetch)
│   │   ├── App.jsx                      # Componente principal de la app
│   │   ├── main.jsx                     # Punto de entrada
│   │   └── index.css                    # Estilos globales
│   └── package.json
└── README.md
\`\`\`

## Uso

### Como Usuario Invitado
1. Abre la aplicación en el navegador
2. Busca alimentos en el campo de búsqueda
3. Agrega alimentos a tu lista de consumo
4. Ajusta las cantidades en gramos
5. Verifica los totales de macronutrientes
6. Exporta tus datos a CSV/PDF si lo deseas

**Nota**: Los datos se pierden al recargar la página (no persisten)

### Como Usuario Registrado
1. Click en "Iniciar Sesión / Registrarse"
2. Regístrate con tu email y contraseña
3. Busca y agrega alimentos
4. Establece tu meta de proteínas en el campo correspondiente
5. Guarda tu consumo diario en el servidor
6. Consulta historial de días anteriores
7. Compara tu consumo actual con el de ayer

## Endpoints de la API

### Autenticación
- \`POST /api/auth/register\` - Registrar nuevo usuario
- \`POST /api/auth/login\` - Iniciar sesión

### Alimentos
- \`GET /api/alimentos/buscar?q=termino\` - Buscar alimentos

### Consumos (requiere autenticación)
- \`POST /api/consumos\` - Guardar consumo de alimento
- \`GET /api/consumos/historial?fecha=YYYY-MM-DD\` - Obtener historial por fecha

## Características Implementadas

### Modo Oscuro/Claro
- Alternar tema con botón en navbar
- Persistencia del tema en localStorage
- Estilos adaptados para ambos modos

### Responsive Móvil
- Layout flexible que se adapta a diferentes tamaños
- Columnas se apilan en pantallas pequeñas
- Botones y elementos touch-friendly

### Animaciones
- Transiciones suaves en elementos interactivos
- FadeIn en tarjetas de alimentos
- Hover effects en botones
- Animaciones en barras de progreso

### Metas Nutricionales
- Configurar meta de proteínas personalizada
- Barra de progreso visual
- Indicador de porcentaje completado
- Persistencia en localStorage

### Comparación de Días
- Muestra consumo de ayer automáticamente
- Indica % de cambio vs ayer
- Flechas visuales (↑↓=) según tendencia

### Exportación
- CSV con datos detallados por alimento
- PDF mediante window.print()
- Incluye resumen total de macronutrientes

## Variables de Entorno

### Backend (\`.env\`)
\`\`\`env
PORT=5000                              # Puerto del servidor
MONGODB_URI=mongodb://localhost:27017     # URI de conexión MongoDB
JWT_SECRET=secreto_seguro                # Secreto para tokens JWT
\`\`\`

## Desarrollo

### Scripts Útiles

**Backend:**
- \`npm start\` - Inicia el servidor en modo producción
- \`npm run dev\` - Inicia el servidor con nodemon (si está configurado)

**Frontend:**
- \`npm run dev\` - Inicia el servidor de desarrollo
- \`npm run build\` - Construye para producción
- \`npm run preview\` - Previsualiza el build de producción
- \`npm run lint\` - Ejecuta el linter

## Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el repositorio
2. Crea una rama para tu feature (\`git checkout -b feature/AmazingFeature\`)
3. Commit tus cambios (\`git commit -m 'Add some AmazingFeature'\`)
4. Push a la rama (\`git push origin feature/AmazingFeature\`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT.

## Autores

- Tu Nombre - Desarrollo inicial

## Contacto

Para reportar issues o sugerencias, por favor abre un issue en el repositorio.

---

**Nota**: Este proyecto fue creado con fines educativos y de demostración.
