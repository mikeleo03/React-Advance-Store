import axios from 'axios'
import { useAuthStore } from '@/store/auth-store'
import { Product, Order, AuthResponse } from '@/types'

export const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', { email, password })
    return response.data
  }
}

export const productsApi = {
  getAll: async (): Promise<Product[]> => {
    const response = await api.get<Product[]>('/products')
    return response.data
  },
  
  getById: async (id: string): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`)
    return response.data
  }
}

export const ordersApi = {
  getAll: async (): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders')
    return response.data
  },
  
  delete: async (id: string): Promise<{ success: boolean; deleted: string }> => {
    const response = await api.delete<{ success: boolean; deleted: string }>(`/orders/${id}`)
    return response.data
  }
}