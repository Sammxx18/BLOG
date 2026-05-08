const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

// Configuraciones
const config = require('./utils/config')
const logger = require('./utils/logger')
const middleware = require('./utils/middleware')

// Rutas
const blogsRouter = require('./routes/api/blogs')

const app = express()

// Conectar a MongoDB
mongoose.connect(config.MONGODB_URI)
  .then(() => {
    logger.info('✅ Conectado a MongoDB')
  })
  .catch((error) => {
    logger.error('❌ Error conectando a MongoDB:', error.message)
    process.exit(1)
  })

// Middlewares
app.use(cors())
app.use(express.json())
app.use(middleware.requestLogger)

// Rutas
app.use('/api/blogs', blogsRouter)

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor funcionando correctamente' })
})

// Middlewares de manejo de errores (siempre al final)
app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

// Iniciar servidor
app.listen(config.PORT, () => {
  logger.info(`🚀 Servidor corriendo en puerto ${config.PORT}`)
  logger.info(`📝 Blog API: http://localhost:${config.PORT}/api/blogs`)
})

module.exports = app