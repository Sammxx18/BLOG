// utils/config.js
require('dotenv').config()

const PORT = process.env.PORT || 3000

// ✅ Configuración específica para entorno de test
const MONGODB_URI = process.env.NODE_ENV === 'test'
  ? process.env.TEST_MONGODB_URI || 'mongodb://localhost:27017/bloglist_test'
  : process.env.MONGODB_URI || 'mongodb://localhost:27017/bloglist'

console.log('🔧 NODE_ENV:', process.env.NODE_ENV || 'development')
console.log('📊 MONGODB_URI:', MONGODB_URI)

module.exports = {
  PORT,
  MONGODB_URI
}