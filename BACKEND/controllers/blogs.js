const Blog = require('../models/blog')
const logger = require('../utils/logger')

const getAllBlogs = async () => {
  try {
    return await Blog.find({})
  } catch (error) {
    logger.error('Error fetching blogs:', error)
    throw error
  }
}

const createBlog = async (blogData) => {
  try {
    const blog = new Blog(blogData)
    return await blog.save()
  } catch (error) {
    logger.error('Error creating blog:', error)
    throw error
  }
}

const deleteBlog = async (id) => {
  try {
    return await Blog.findByIdAndDelete(id)
  } catch (error) {
    logger.error('Error deleting blog:', error)
    throw error
  }
}

const updateBlog = async (id, blogData) => {
  try {
    return await Blog.findByIdAndUpdate(
      id,
      blogData,
      { new: true, runValidators: true }
    )
  } catch (error) {
    logger.error('Error updating blog:', error)
    throw error
  }
}

const getBlogById = async (id) => {
  try {
    return await Blog.findById(id)
  } catch (error) {
    logger.error('Error fetching blog by id:', error)
    throw error
  }
}

module.exports = {
  getAllBlogs,
  createBlog,
  deleteBlog,
  updateBlog,
  getBlogById
}