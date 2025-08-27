// src/routes/product.routes.js
const router = require('express').Router();
const path = require('path');

// usa rutas absolutas para evitar errores de require
const auth         = require(path.join(__dirname, '..', 'middlewares', 'auth.middleware.js'));
const mapProductEs = require(path.join(__dirname, '..', 'middlewares', 'mapProductEs.js'));
const ctrl         = require(path.join(__dirname, '..', 'controllers', 'product.controller.js'));

// Crear (protegido + mapeo ES->EN)
router.post('/', auth, mapProductEs, ctrl.create);

// Listar (público)
router.get('/', ctrl.list);

// Detalle (público)
router.get('/:id', ctrl.detail);

// Actualizar (protegido + mapeo ES->EN)
router.put('/:id', auth, mapProductEs, ctrl.update);

// Eliminar (protegido)
router.delete('/:id', auth, ctrl.remove);

module.exports = router;
