import { http, HttpResponse } from 'msw'
import { mockProducts, mockOrders, mockUsers } from './mock-data'
import { generateJWT, verifyJWT } from './jwt'

export const handlers = [
  // Auth endpoints
  http.post('/api/auth/login', async ({ request }) => {
    const { email, password } = await request.json() as { email: string; password: string }
    
    // JWT-based authentication
    if (email === 'admin@store.com' && password === 'admin') {
      const user = mockUsers.find(u => u.email === email)
      if (user) {
        const token = generateJWT(user)
        return HttpResponse.json({
          user,
          token
        })
      }
    }
    
    if (email === 'customer@example.com' && password === 'customer') {
      const user = mockUsers.find(u => u.email === email)
      if (user) {
        const token = generateJWT(user)
        return HttpResponse.json({
          user,
          token
        })
      }
    }
    
    return HttpResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    )
  }),

  // Products endpoints
  http.get('/api/products', () => {
    return HttpResponse.json(mockProducts)
  }),

  http.get('/api/products/:id', ({ params }) => {
    const product = mockProducts.find(p => p.id === params.id)
    if (!product) {
      return HttpResponse.json({ error: 'Product not found' }, { status: 404 })
    }
    return HttpResponse.json(product)
  }),

  // Orders endpoints (protected)
  http.get('/api/orders', ({ request }) => {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const token = authHeader.replace('Bearer ', '')
    const decoded = verifyJWT(token)
    
    if (!decoded) {
      return HttpResponse.json({ error: 'Invalid token' }, { status: 401 })
    }
    
    // Add delay to simulate real API
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(HttpResponse.json(mockOrders))
      }, 800)
    })
  }),

  http.delete('/api/orders/:id', ({ params, request }) => {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const token = authHeader.replace('Bearer ', '')
    const decoded = verifyJWT(token)
    
    if (!decoded) {
      return HttpResponse.json({ error: 'Invalid token' }, { status: 401 })
    }
    
    if (decoded.role !== 'admin') {
      return HttpResponse.json({ error: 'Forbidden - Admin access required' }, { status: 403 })
    }
    
    // Actually remove the order from mockOrders
    const orderId = params.id as string
    const index = mockOrders.findIndex(order => order.id === orderId)
    if (index > -1) {
      mockOrders.splice(index, 1)
    }
    
    return HttpResponse.json({ success: true, deleted: orderId })
  }),

  // Placeholder image service
  http.get('/api/placeholder/:size', ({ params }) => {
    const size = params.size as string
    // Return a simple SVG placeholder
    const svg = `<svg width="${size.split('/')[0]}" height="${size.split('/')[1] || size.split('/')[0]}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#f3f4f6"/>
      <text x="50%" y="50%" text-anchor="middle" dy="0.3em" font-family="Arial" font-size="14" fill="#9ca3af">
        ${size}
      </text>
    </svg>`
    
    return HttpResponse.text(svg, {
      headers: {
        'Content-Type': 'image/svg+xml',
      },
    })
  })
]