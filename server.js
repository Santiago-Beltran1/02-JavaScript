require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const productosRouter = require('./routes/productos');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de seguridad y logging
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/productos', productosRouter);

// Salud
app.get('/api', (req, res) => {
  res.json({
    message: 'API RESTful funcionando correctamente',
    version: '1.0.0',
    endpoints: [
      'GET /api/productos',
      'GET /api/productos/:id',
      'POST /api/productos',
      'PUT /api/productos/:id',
      'PATCH /api/productos/:id',
      'DELETE /api/productos/:id'
    ]
  });
});

// Manejo de errores 404
app.use('*', (req, res) => {
  res.status(404).json({
    error: true,
    message: 'Endpoint no encontrado'
  });
});

// Middleware global de errores
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(` API corriendo en http://localhost:${PORT}`);
  console.log(`Documentación: http://localhost:${PORT}/api`);
});
