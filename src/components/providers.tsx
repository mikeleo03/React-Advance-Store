'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, useEffect } from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000,   // 10 minutes (was cacheTime)
        retry: 1, // Allow 1 retry for MSW timing issues
        retryDelay: 1000, // Wait 1 second before retry
        refetchOnWindowFocus: false,
      },
    },
  }))

  const [isClient, setIsClient] = useState(false)
  const [mswReady, setMswReady] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    // Initialize MSW for browser only in development
    if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log('🔧 Initializing MSW...')
      import('@/lib/mock-browser').then(({ worker }) => {
        worker.start({
          onUnhandledRequest: 'bypass',
          serviceWorker: {
            url: '/mockServiceWorker.js'
          }
        }).then(() => {
          console.log('✅ MSW started successfully!')
          // Give MSW a moment to fully initialize
          setTimeout(() => {
            setMswReady(true)
          }, 500)
        }).catch((error) => {
          console.error('❌ MSW failed to start:', error)
          setMswReady(true) // Proceed anyway for production
        })
      }).catch((error) => {
        console.error('❌ Failed to import MSW:', error)
        setMswReady(true) // Proceed anyway for production
      })
    } else {
      // In production, MSW isn't needed
      setMswReady(true)
    }
  }, [])

  if (!isClient || !mswReady) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing demo API...</p>
        </div>
      </div>
    )
  }

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}