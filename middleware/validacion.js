const { body, validationResult } = require('express-validator');
const { isUUID } = require('validator');

const validarProducto = [
  body('nombre')
    .isLength({ min: 3, max: 100 }).withMessage('Nombre entre 3-100 caracteres')
    .trim().escape(),
  body('precio')
    .isFloat({ min: 0.01 }).withMessage('Precio debe ser mayor a 0'),
  body('stock')
    .isInt({ min: 0 }).withMessage('Stock debe ser 0 o mayor'),
  body('descripcion')
    .optional()
    .isLength({ max: 500 }).withMessage('Descripción máximo 500 caracteres')
    .trim().escape()
];

const validarId = (req, res, next) => {
  const { id } = req.params;
  if (!isUUID(id, 4)) {
    return res.status(400).json({
      error: true,
      message: 'ID debe ser un UUID válido'
    });
  }
  next();
};

const manejarErroresValidacion = (req, res, next) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(422).json({
      error: true,
      message: 'Datos inválidos',
      errors: errores.array()
    });
  }
  next();
};

module.exports = {
  validarProducto,
  validarId,
  manejarErroresValidacion
};
