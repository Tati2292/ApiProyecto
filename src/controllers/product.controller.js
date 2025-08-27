// src/controllers/product.controller.js
const mongoose = require('mongoose');
const Product  = require('../models/product.js');

exports.create = async (req, res) => {
  try {
    const doc = await Product.create(req.body);
    return res.status(201).json({ status: 'ok', data: doc });
  } catch (err) {
    console.error('POST /products error:', err);
    return res.status(400).json({ status: 'error', message: err.message });
  }
};

exports.list = async (req, res) => {
  const { q, category, page = 1, limit = 10, sort = 'createdAt' } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (category) filter.category = category;

  const docs = await Product.find(filter)
    .sort(sort)
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  return res.json({ status: 'ok', data: docs });
};

exports.detail = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ status: 'error', message: 'ID inválido' });
  }
  const doc = await Product.findById(id);
  if (!doc) return res.status(404).json({ status: 'error', message: 'No encontrado' });
  return res.json({ status: 'ok', data: doc });
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ status: 'error', message: 'ID inválido' });
    }

    // Solo campos permitidos
    const allowed = ['name', 'description', 'category', 'price', 'stock'];
    const update = {};
    for (const k of allowed) {
      if (req.body[k] !== undefined && req.body[k] !== '') update[k] = req.body[k];
    }

    // Coerción de tipos por si acaso
    if (update.price !== undefined) update.price = Number(update.price);
    if (update.stock !== undefined) update.stock = Number(update.stock);

    if (Object.keys(update).length === 0) {
      return res.status(400).json({ status: 'error', message: 'Nada para actualizar' });
    }

    const doc = await Product.findByIdAndUpdate(id, update, {
      new: true,
      runValidators: true,
      context: 'query',
    });

    if (!doc) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }

    return res.json({ status: 'ok', data: doc });
  } catch (err) {
    console.error('PUT /products/:id error:', err);
    return res.status(500).json({ status: 'error', message: 'Error actualizando', detail: err.message });
  }
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ status: 'error', message: 'ID inválido' });
  }
  const doc = await Product.findByIdAndDelete(id);
  if (!doc) return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
  return res.json({ status: 'ok', message: 'Eliminado' });
};
