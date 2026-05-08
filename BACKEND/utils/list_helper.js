// 4.3 - Función dummy
const dummy = (blogs) => {
  return 1
}

// 4.4 - Función totalLikes
const totalLikes = (blogs) => {
  if (blogs.length === 0) return 0
  
  const sumaLikes = blogs.reduce((sum, blog) => {
    return sum + blog.likes
  }, 0)
  
  return sumaLikes
}

// 4.5 - Función favoriteBlog
const favoriteBlog = (blogs) => {
  if (blogs.length === 0) return null
  
  const blogMasLiked = blogs.reduce((max, blog) => {
    return (blog.likes > max.likes) ? blog : max
  }, blogs[0])
  
  return {
    title: blogMasLiked.title,
    author: blogMasLiked.author,
    likes: blogMasLiked.likes
  }
}

// 4.6 - Función mostBlogs
const mostBlogs = (blogs) => {
  if (blogs.length === 0) return null
  
  const contadorAutor = {}
  
  blogs.forEach(blog => {
    contadorAutor[blog.author] = (contadorAutor[blog.author] || 0) + 1
  })
  
  let autorMax = null
  let blogsMax = 0
  
  for (const [author, count] of Object.entries(contadorAutor)) {
    if (count > blogsMax) {
      blogsMax = count
      autorMax = author
    }
  }
  
  return {
    author: autorMax,
    blogs: blogsMax
  }
}

// 4.7 - Función mostLikes
const mostLikes = (blogs) => {
  if (blogs.length === 0) return null
  
  const likesPorAutor = {}
  
  blogs.forEach(blog => {
    likesPorAutor[blog.author] = (likesPorAutor[blog.author] || 0) + blog.likes
  })
  
  let autorMax = null
  let likesMax = 0
  
  for (const [author, totalLikes] of Object.entries(likesPorAutor)) {
    if (totalLikes > likesMax) {
      likesMax = totalLikes
      autorMax = author
    }
  }
  
  return {
    author: autorMax,
    likes: likesMax
  }
}

// Exportar todas las funciones
module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes
}