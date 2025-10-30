export interface Product {
  id: string
  name: string
  price: number
  image: string
  description: string
  category: string
}

export interface Order {
  id: string
  customerName: string
  customerEmail: string
  products: Array<{
    id: string
    name: string
    quantity: number
    price: number
  }>
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  createdAt: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'admin' | 'customer'
}

export interface AuthResponse {
  user: User
  token: string
}

export interface ApiError {
  error: string
}