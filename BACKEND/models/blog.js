const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'El título es obligatorio']
  },
  author: {
    type: String,
    required: [true, 'El autor es obligatorio']
  },
  url: {
    type: String,
    required: [true, 'La URL es obligatoria']
  },
  likes: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true // Añade createdAt y updatedAt automáticamente
})

// Transformar para JSON
blogSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Blog', blogSchema)