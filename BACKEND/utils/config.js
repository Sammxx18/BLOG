require('dotenv').config()

const PORT = process.env.PORT

// Si estamos en modo test, usar la BD de prueba, si no, la BD normal
const MONGODB_URI = process.env.NODE_ENV === 'test'
  ? process.env.TEST_MONGODB_URI
  : process.env.MONGODB_URI

module.exports = {
  MONGODB_URI,
  PORT
}