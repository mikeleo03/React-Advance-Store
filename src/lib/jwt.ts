import { User } from '@/types'

const JWT_SECRET = process.env.JWT_SECRET || 'demo-secret-key-for-presentation'

export interface JWTPayload {
  userId: string
  email: string
  role: 'admin' | 'customer'
  iat: number
  exp: number
  iss: string
  aud: string
}

// Browser-compatible JWT implementation for demo
export function generateJWT(user: User): string {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  }

  const now = Math.floor(Date.now() / 1000)
  const payload: JWTPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    iat: now,
    exp: now + (60 * 60), // 1 hour
    iss: 'react-advance-store',
    aud: 'dashboard-users'
  }

  const encodedHeader = base64UrlEncode(JSON.stringify(header))
  const encodedPayload = base64UrlEncode(JSON.stringify(payload))
  const signature = base64UrlEncode(`${encodedHeader}.${encodedPayload}.${JWT_SECRET}`)

  return `${encodedHeader}.${encodedPayload}.${signature}`
}

export function verifyJWT(token: string): JWTPayload | null {
  try {
    const [headerB64, payloadB64, signatureB64] = token.split('.')
    
    // Verify signature (simplified for demo)
    const expectedSignature = base64UrlEncode(`${headerB64}.${payloadB64}.${JWT_SECRET}`)
    if (signatureB64 !== expectedSignature) {
      console.error('JWT signature verification failed')
      return null
    }

    const payload = JSON.parse(base64UrlDecode(payloadB64)) as JWTPayload
    
    // Check expiration
    const now = Math.floor(Date.now() / 1000)
    if (payload.exp < now) {
      console.error('JWT token expired')
      return null
    }

    return payload
  } catch (error) {
    console.error('JWT verification failed:', error)
    return null
  }
}

export function decodeJWT(token: string): JWTPayload | null {
  try {
    const [, payloadB64] = token.split('.')
    return JSON.parse(base64UrlDecode(payloadB64)) as JWTPayload
  } catch (error) {
    console.error('JWT decode failed:', error)
    return null
  }
}

export function isTokenExpired(token: string): boolean {
  const decoded = decodeJWT(token)
  if (!decoded) return true
  
  const currentTime = Math.floor(Date.now() / 1000)
  return decoded.exp < currentTime
}

// Helper functions for base64url encoding/decoding
function base64UrlEncode(str: string): string {
  return btoa(str)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

function base64UrlDecode(str: string): string {
  // Add padding if needed
  str += '='.repeat((4 - str.length % 4) % 4)
  // Replace URL-safe characters
  str = str.replace(/-/g, '+').replace(/_/g, '/')
  return atob(str)
}