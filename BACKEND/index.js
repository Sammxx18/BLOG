// index.js
const app = require('./app')
const config = require('./utils/config')
const { connectDB } = require('./utils/db')

// Conectar a MongoDB (solo si no estamos en test)
if (process.env.NODE_ENV !== 'test') {
  connectDB()
}

if (process.env.NODE_ENV !== 'test') {
  app.listen(config.PORT, () => {
    console.log(`Server running on port ${config.PORT}`)
  })
}

module.exports = app