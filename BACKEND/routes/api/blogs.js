// routes/api/blogs.js
const express = require('express')
const router = express.Router()
const blogController = require('../../controllers/blogs')

// GET /api/blogs
router.get('/', async (req, res, next) => {
  try {
    const blogs = await blogController.getAllBlogs()
    res.json(blogs)
  } catch (error) {
    next(error)
  }
})

// GET /api/blogs/:id
router.get('/:id', async (req, res, next) => {
  try {
    const blog = await blogController.getBlogById(req.params.id)
    if (blog) {
      res.json(blog)
    } else {
      res.status(404).json({ error: 'blog not found' })
    }
  } catch (error) {
    next(error)
  }
})

// POST /api/blogs
router.post('/', async (req, res, next) => {
  const { title, author, url, likes } = req.body

  if (!title || !url) {
    return res.status(400).json({ error: 'title and url are required' })
  }

  try {
    const savedBlog = await blogController.createBlog({ title, author, url, likes })
    res.status(201).json(savedBlog)
  } catch (error) {
    next(error)
  }
})

// ✅ DELETE /api/blogs/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const deletedBlog = await blogController.deleteBlog(req.params.id)
    
    if (deletedBlog) {
      res.status(204).end()
    } else {
      res.status(404).json({ error: 'blog not found' })
    }
  } catch (error) {
    next(error)
  }
})

// ✅ PUT /api/blogs/:id
router.put('/:id', async (req, res, next) => {
  const { title, author, url, likes } = req.body

  try {
    const updatedBlog = await blogController.updateBlog(req.params.id, { title, author, url, likes })
    
    if (updatedBlog) {
      res.json(updatedBlog)
    } else {
      res.status(404).json({ error: 'blog not found' })
    }
  } catch (error) {
    next(error)
  }
})

module.exports = router