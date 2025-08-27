const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const { nombre, correo, contrasena } = req.body;
    if (!nombre || !correo || !contrasena) {
      return res.status(400).json({ status: 'error', message: 'Faltan datos (nombre, correo, contrasena)' });
    }
    const existe = await User.findOne({ correo: correo.toLowerCase() });
    if (existe) {
      return res.status(409).json({ status: 'error', message: 'El correo ya está registrado' });
    }
    const hash = await bcrypt.hash(contrasena, 10);
    const u = await User.create({ nombre, correo: correo.toLowerCase(), contrasenaHash: hash });
    return res.status(201).json({ status: 'ok', message: 'Registro exitoso', userId: u._id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Error en el servidor' });
  }
};

exports.login = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;
    if (!correo || !contrasena) {
      return res.status(400).json({ status: 'error', message: 'Faltan credenciales' });
    }
    const u = await User.findOne({ correo: correo.toLowerCase() });
    if (!u) {
      return res.status(401).json({ status: 'error', message: 'Credenciales inválidas' });
    }
    const ok = await bcrypt.compare(contrasena, u.contrasenaHash);
    if (!ok) {
      return res.status(401).json({ status: 'error', message: 'Credenciales inválidas' });
    }
    const secret = process.env.JWT_SECRET || 'dev_secret';
    const token = jwt.sign({ uid: u._id, correo: u.correo }, secret, { expiresIn: '12h' });
    return res.json({ status: 'ok', message: 'Autenticación satisfactoria', token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ status: 'error', message: 'Error en el servidor' });
  }
};
