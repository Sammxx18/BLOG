const logger = require('./logger')

// Middleware para manejar rutas no encontradas
const unknownEndpoint = (request, response) => {
  response.status(404).json({ error: 'Endpoint no encontrado' })
}

// Middleware global de manejo de errores
const errorHandler = (error, request, response, next) => {
  logger.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).json({ error: 'ID mal formateado' })
  } 
  
  if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  next(error)
}

// Middleware para loggear requests
const requestLogger = (request, response, next) => {
  logger.info('Método:', request.method)
  logger.info('Path:', request.path)
  logger.info('Body:', request.body)
  logger.info('---')
  next()
}

module.exports = {
  unknownEndpoint,
  errorHandler,
  requestLogger
}