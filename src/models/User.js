const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  correo: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  contrasenaHash: { type: String, required: true }
}, { timestamps: true, collection: 'usuarios' });

module.exports = mongoose.model('User', userSchema);
