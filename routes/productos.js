const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { productos } = require('../data/productos');
const {
  validarProducto,
  validarId,
  manejarErroresValidacion
} = require('../middleware/validacion');

const router = express.Router();

// GET /api/productos - Listar todos (200 OK)
router.get('/', (req, res) => {
  const pagina = parseInt(req.query.pagina) || 1;
  const limite = parseInt(req.query.limite) || 10;
  
  const inicio = (pagina - 1) * limite;
  const fin = inicio + limite;
  
  const resultado = productos.slice(inicio, fin);
  
  res.status(200).json({
    success: true,
    data: resultado,
    meta: {
      pagina,
      limite,
      total: productos.length,
      total_paginas: Math.ceil(productos.length / limite)
    }
  });
});

// GET /api/productos/:id - Obtener uno (200 OK, 404 Not Found)
router.get('/:id', validarId, (req, res) => {
  const { id } = req.params;
  const producto = productos.find(p => p.id === id);
  
  if (!producto) {
    return res.status(404).json({
      error: true,
      message: 'Producto no encontrado'
    });
  }
  
  res.status(200).json({
    success: true,
    data: producto
  });
});

// POST /api/productos - Crear nuevo (201 Created)
router.post('/',
  validarProducto,
  manejarErroresValidacion,
  (req, res) => {
    const nuevoProducto = {
      id: uuidv4(),
      ...req.body
    };
    
    productos.push(nuevoProducto);
    
    res.status(201).json({
      success: true,
      data: nuevoProducto,
      message: 'Producto creado exitosamente'
    });
  }
);

// PUT /api/productos/:id - Actualizar completo (200 OK)
router.put('/:id',
  validarId,
  validarProducto,
  manejarErroresValidacion,
  (req, res) => {
    const { id } = req.params;
    const indice = productos.findIndex(p => p.id === id);
    
    if (indice === -1) {
      return res.status(404).json({
        error: true,
        message: 'Producto no encontrado'
      });
    }
    
    productos[indice] = {
      id,
      ...req.body
    };
    
    res.status(200).json({
      success: true,
      data: productos[indice],
      message: 'Producto actualizado'
    });
  }
);

// PATCH /api/productos/:id - Actualizar parcial (200 OK)
router.patch('/:id',
  validarId,
  (req, res) => {
    const { id } = req.params;
    const indice = productos.findIndex(p => p.id === id);
    
    if (indice === -1) {
      return res.status(404).json({
        error: true,
        message: 'Producto no encontrado'
      });
    }
    
    productos[indice] = {
      ...productos[indice],
      ...req.body
    };
    
    res.status(200).json({
      success: true,
      data: productos[indice],
      message: 'Producto actualizado parcialmente'
    });
  }
);

// DELETE /api/productos/:id - Eliminar (204 No Content)
router.delete('/:id', validarId, (req, res) => {
  const { id } = req.params;
  const indice = productos.findIndex(p => p.id === id);
  
  if (indice === -1) {
    return res.status(404).json({
      error: true,
      message: 'Producto no encontrado'
    });
  }
  
  productos.splice(indice, 1);
  
  res.status(204).send();
});

module.exports = router;
