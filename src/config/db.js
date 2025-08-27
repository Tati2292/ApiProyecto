const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) {
    console.error('❌ MONGO_URI no está configurada. Crea tu archivo .env basado en .env.example');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri);
    console.log('✅ Conectado a MongoDB');
  } catch (err) {
    console.error('❌ Error al conectar a MongoDB:', err.message);
    process.exit(1);
  }
}

module.exports = { connectDB };
