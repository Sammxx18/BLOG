// controllers/blogs.js
const Blog = require('../models/blog')

// Obtener todos los blogs
const getAllBlogs = async () => {
  return await Blog.find({})
}

// Obtener un blog por ID
const getBlogById = async (id) => {
  return await Blog.findById(id)
}

// Crear un nuevo blog
const createBlog = async (blogData) => {
  const blog = new Blog({
    title: blogData.title,
    author: blogData.author || '',
    url: blogData.url,
    likes: blogData.likes !== undefined ? blogData.likes : 0
  })
  return await blog.save()
}

// ✅ DELETE - Eliminar un blog por ID
const deleteBlog = async (id) => {
  return await Blog.findByIdAndDelete(id)
}

// ✅ PUT - Actualizar un blog por ID
const updateBlog = async (id, blogData) => {
  return await Blog.findByIdAndUpdate(
    id, 
    blogData, 
    { new: true, runValidators: true }
  )
}

module.exports = {
  getAllBlogs,
  getBlogById,
  createBlog,
  deleteBlog,
  updateBlog
}