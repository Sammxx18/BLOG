// utils/db.js
const mongoose = require('mongoose')
const config = require('./config')

const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI)
    console.log('✅ Conectado a MongoDB')
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error.message)
    if (process.env.NODE_ENV !== 'test') {
      process.exit(1)
    }
  }
}

const disconnectDB = async () => {
  await mongoose.connection.close()
  console.log('🔌 Desconectado de MongoDB')
}

module.exports = {
  connectDB,
  disconnectDB
}