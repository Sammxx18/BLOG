const express = require('express')
const router = express.Router()
const blogController = require('../../controllers/blogs')

// GET all blogs
router.get('/', async (request, response, next) => {
  try {
    const blogs = await blogController.getAllBlogs()
    response.json(blogs)
  } catch (error) {
    next(error)
  }
})

// GET blog by id
router.get('/:id', async (request, response, next) => {
  try {
    const blog = await blogController.getBlogById(request.params.id)
    if (blog) {
      response.json(blog)
    } else {
      response.status(404).json({ error: 'Blog no encontrado' })
    }
  } catch (error) {
    next(error)
  }
})

// POST new blog
router.post('/', async (request, response, next) => {
  try {
    const blog = await blogController.createBlog(request.body)
    response.status(201).json(blog)
  } catch (error) {
    next(error)
  }
})

// DELETE blog
router.delete('/:id', async (request, response, next) => {
  try {
    const blog = await blogController.deleteBlog(request.params.id)
    if (blog) {
      response.status(204).end()
    } else {
      response.status(404).json({ error: 'Blog no encontrado' })
    }
  } catch (error) {
    next(error)
  }
})

// PUT update blog
router.put('/:id', async (request, response, next) => {
  try {
    const blog = await blogController.updateBlog(request.params.id, request.body)
    if (blog) {
      response.json(blog)
    } else {
      response.status(404).json({ error: 'Blog no encontrado' })
    }
  } catch (error) {
    next(error)
  }
})

module.exports = router