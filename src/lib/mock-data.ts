import { Product, Order, User } from '@/types'

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 299,
    image: '/api/placeholder/300/300',
    description: 'Premium wireless headphones with noise cancellation',
    category: 'Electronics'
  },
  {
    id: '2',
    name: 'Smart Watch',
    price: 399,
    image: '/api/placeholder/300/300',
    description: 'Advanced smartwatch with health tracking',
    category: 'Electronics'
  },
  {
    id: '3',
    name: 'Coffee Maker',
    price: 159,
    image: '/api/placeholder/300/300',
    description: 'Automatic coffee maker with timer',
    category: 'Home'
  },
  {
    id: '4',
    name: 'Running Shoes',
    price: 129,
    image: '/api/placeholder/300/300',
    description: 'Comfortable running shoes for daily use',
    category: 'Sports'
  }
]

export const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Doe',
    customerEmail: 'john@example.com',
    products: [
      { id: '1', name: 'Wireless Headphones', quantity: 1, price: 299 }
    ],
    total: 299,
    status: 'delivered',
    createdAt: '2024-01-15T10:30:00Z'
  },
  {
    id: 'ORD-002',
    customerName: 'Jane Smith',
    customerEmail: 'jane@example.com',
    products: [
      { id: '2', name: 'Smart Watch', quantity: 1, price: 399 },
      { id: '4', name: 'Running Shoes', quantity: 1, price: 129 }
    ],
    total: 528,
    status: 'processing',
    createdAt: '2024-01-16T14:20:00Z'
  },
  {
    id: 'ORD-003',
    customerName: 'Mike Johnson',
    customerEmail: 'mike@example.com',
    products: [
      { id: '3', name: 'Coffee Maker', quantity: 2, price: 159 }
    ],
    total: 318,
    status: 'shipped',
    createdAt: '2024-01-17T09:15:00Z'
  }
]

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@store.com',
    role: 'admin'
  },
  {
    id: '2', 
    name: 'Customer User',
    email: 'customer@example.com',
    role: 'customer'
  }
]