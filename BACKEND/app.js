// app.js
const express = require('express')
const cors = require('cors')
const blogsRouter = require('./routes/api/blogs')

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Rutas
app.use('/api/blogs', blogsRouter)

// Manejador de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

// Manejador global de errores
app.use((error, req, res, next) => {
  console.error('Error:', error.message)
  
  if (error.name === 'CastError') {
    return res.status(400).json({ error: 'ID mal formateado' })
  }
  
  if (error.name === 'ValidationError') {
    return res.status(400).json({ error: error.message })
  }
  
  res.status(500).json({ error: 'Error interno del servidor' })
})

module.exports = app