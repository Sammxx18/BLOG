// test/blog_api.test.js
const { test, describe, before, after } = require('node:test')
const assert = require('node:assert')
const supertest = require('supertest')
const mongoose = require('mongoose')
const app = require('../app')
const Blog = require('../models/blog')
const { connectDB, disconnectDB } = require('../utils/db')

const api = supertest(app)

const initialBlogs = [
  { title: 'React patterns', author: 'Michael Chan', url: 'https://reactpatterns.com/', likes: 7 },
  { title: 'Go To Statement Considered Harmful', author: 'Edsger W. Dijkstra', url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html', likes: 5 }
]

// ✅ Conectar ANTES de las pruebas
before(async () => {
  if (mongoose.connection.readyState === 0) {
    await connectDB()
  }
  await Blog.deleteMany({})
  for (let blog of initialBlogs) {
    const blogObject = new Blog(blog)
    await blogObject.save()
  }
})

// ✅ Desconectar DESPUÉS de las pruebas
after(async () => {
  await disconnectDB()
})

// ============ PRUEBAS PARA DELETE ============
describe('DELETE /api/blogs/:id', () => {
  test('succeeds with status 204 if id is valid', async () => {
    const response = await api.get('/api/blogs')
    const blogToDelete = response.body[0]

    await api
      .delete(`/api/blogs/${blogToDelete.id}`)
      .expect(204)

    const newResponse = await api.get('/api/blogs')
    assert.strictEqual(newResponse.body.length, initialBlogs.length - 1)
  })

  test('fails with status 404 if blog does not exist', async () => {
    const nonExistentId = new mongoose.Types.ObjectId()
    await api
      .delete(`/api/blogs/${nonExistentId}`)
      .expect(404)
  })

  test('fails with status 400 if id is invalid', async () => {
    const invalidId = 'invalid-id'
    await api
      .delete(`/api/blogs/${invalidId}`)
      .expect(400)
  })
})

// ============ PRUEBAS PARA PUT ============
describe('PUT /api/blogs/:id', () => {
  test('succeeds with status 200 updating likes', async () => {
    const response = await api.get('/api/blogs')
    const blogToUpdate = response.body[0]
    
    const updatedBlog = {
      title: blogToUpdate.title,
      author: blogToUpdate.author,
      url: blogToUpdate.url,
      likes: blogToUpdate.likes + 5
    }

    const updatedResponse = await api
      .put(`/api/blogs/${blogToUpdate.id}`)
      .send(updatedBlog)
      .expect(200)

    assert.strictEqual(updatedResponse.body.likes, blogToUpdate.likes + 5)
  })

  test('fails with status 404 if blog does not exist', async () => {
    const nonExistentId = new mongoose.Types.ObjectId()
    const updatedBlog = {
      title: 'Test Title',
      author: 'Test Author',
      url: 'http://test.com',
      likes: 10
    }

    await api
      .put(`/api/blogs/${nonExistentId}`)
      .send(updatedBlog)
      .expect(404)
  })

  test('fails with status 400 if id is invalid', async () => {
    const invalidId = 'invalid-id'
    const updatedBlog = {
      title: 'Test Title',
      author: 'Test Author',
      url: 'http://test.com',
      likes: 10
    }

    await api
      .put(`/api/blogs/${invalidId}`)
      .send(updatedBlog)
      .expect(400)
  })
})