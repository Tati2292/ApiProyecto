// src/middlewares/mapProductEs.js
module.exports = function mapProductEs(req, res, next) {
  const b = req.body || {};

  // Mapea español -> inglés si faltan las claves en inglés
  if (b.nombre      !== undefined && req.body.name        === undefined) req.body.name        = b.nombre;
  if (b.descripcion !== undefined && req.body.description === undefined) req.body.description = b.descripcion;
  if (b.categoria   !== undefined && req.body.category    === undefined) req.body.category    = b.categoria;
  if (b.precio      !== undefined && req.body.price       === undefined) req.body.price       = b.precio;
  if (b.stock       !== undefined && req.body.stock       === undefined) req.body.stock       = b.stock;

  // Normaliza números si llegan como string
  if (typeof req.body.price === 'string') req.body.price = Number(req.body.price);
  if (typeof req.body.stock === 'string') req.body.stock = Number(req.body.stock);

  // En POST, exige name y price
  if (req.method === 'POST') {
    if (!req.body.name || req.body.price === undefined) {
      return res.status(400).json({ status: 'error', message: 'name y price son obligatorios' });
    }
  }

  next();
};
