import { notFound } from 'next/navigation'
import Link from 'next/link'
import { mockProducts } from '@/lib/mock-data'
import { ArrowLeft, ShoppingCart } from 'lucide-react'

interface PageProps {
  params: Promise<{ id: string }>
}

async function getProduct(id: string) {
  return mockProducts.find(product => product.id === id)
}

export async function generateStaticParams() {
  return mockProducts.map((product) => ({
    id: product.id,
  }))
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link 
                href="/" 
                className="text-xl font-semibold text-gray-900 hover:text-gray-700 transition-colors"
              >
                React Store
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/login"
                className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link 
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square bg-gray-50 rounded-lg flex items-center justify-center">
            <div className="text-gray-400 text-lg">Product Image</div>
          </div>

          <div>
            <span className="inline-block bg-gray-100 text-gray-600 text-sm font-medium px-3 py-1 rounded-full mb-4">
              {product.category}
            </span>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>
            
            <p className="text-lg text-gray-600 mb-8">
              {product.description}
            </p>
            
            <div className="mb-8">
              <span className="text-4xl font-bold text-gray-900">
                ${product.price}
              </span>
            </div>

            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-4 px-8 rounded-lg flex items-center justify-center space-x-2 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• High-quality materials</li>
                <li>• 1-year warranty included</li>
                <li>• Free shipping on orders over $100</li>
                <li>• 30-day return policy</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}