import jwt from 'jsonwebtoken'
import { createError, getHeader } from 'h3'

// Configuración JWT
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key'
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-token-secret'
const JWT_ACCESS_EXPIRES_IN = '7d'
const JWT_REFRESH_EXPIRES_IN = '30d'

// Interfaces para tokens
export interface JWTPayload {
  sub: string           // user_id
  email: string
  iat: number
  exp: number
  iss: string
  aud: string[]
  jti: string
}

export interface RefreshTokenPayload {
  sub: string
  type: 'refresh'
  iat: number
  exp: number
  iss: string
}

// Configuración de clientes
export const AuthClients = {
  'web-app': {
    name: 'example.com Web App',
    allowed_origins: ['https://localhost:3000', 'https://example.com'],
    access_token_lifetime: 604800,    // 7 días
    refresh_token_lifetime: 30        // 30 días
  }
}

/**
 * Genera un access token JWT
 */
export function generateAccessToken(user: any, clientId: string = 'web-app'): string {
  const client = AuthClients[clientId as keyof typeof AuthClients] || AuthClients['web-app']
  
  const payload: Omit<JWTPayload, 'iat' | 'exp'> = {
    sub: user._id.toString(),
    email: user.email,
    iss: 'example-api',
    aud: [clientId],
    jti: generateJTI()
  }
  
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_ACCESS_EXPIRES_IN
  })
}

/**
 * Genera un refresh token JWT
 */
export function generateRefreshToken(userId: string): string {
  const payload: Omit<RefreshTokenPayload, 'iat' | 'exp'> = {
    sub: userId,
    type: 'refresh',
    iss: 'example-api'
  }
  
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_REFRESH_EXPIRES_IN
  })
}

/**
 * Verifica un access token
 */
export function verifyAccessToken(token: string): JWTPayload {
  try {
    console.log('Verificando token con secret:', JWT_SECRET.substring(0, 10) + '...')
    console.log('Token a verificar:', token.substring(0, 50) + '...')
    
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload
    console.log('Token verificado correctamente:', decoded)
    return decoded
  } catch (error) {
    console.error('Error verificando token:', error)
    console.error('JWT_SECRET usado:', JWT_SECRET.substring(0, 10) + '...')
    throw new Error('Invalid or expired access token')
  }
}

/**
 * Verifica un refresh token
 */
export function verifyRefreshToken(token: string): RefreshTokenPayload {
  try {
    return jwt.verify(token, JWT_SECRET) as RefreshTokenPayload
  } catch (error) {
    throw new Error('Invalid or expired refresh token')
  }
}

/**
 * Extrae el token del header Authorization
 */
export function extractTokenFromHeader(event: any): string {
  const authHeader = getHeader(event, 'authorization')
  
  if (!authHeader || typeof authHeader !== 'string') {
    throw new Error('Authorization header missing')
  }
  
  const parts = authHeader.split(' ')
  
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    throw new Error('Invalid authorization header format')
  }
  
  return parts[1]
}

/**
 * Verifica si un usuario tiene un permiso específico
 */
export function hasPermission(userRole: string, permission: string): boolean {
  // Para example.com, todos los usuarios autenticados tienen permisos básicos
  const basicPermissions = [
    'qr:create',
    'qr:read',
    'qr:update',
    'qr:delete',
    'profile:update'
  ]
  
  return basicPermissions.includes(permission)
}

/**
 * Genera un JTI (JWT ID) único
 */
function generateJTI(): string {
  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
}

/**
 * Valida formato de email
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/
  return emailRegex.test(email)
}

/**
 * Valida formato de contraseña
 */
export function isValidPassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number')
  }
  
  return {
    valid: errors.length === 0,
    errors
  }
}

/**
 * Genera un código de verificación de 6 dígitos
 */
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

/**
 * Genera un token de reset de contraseña
 */
export function generateResetToken(): string {
  return Math.random().toString(36).substr(2, 15) + Date.now().toString(36)
}

/**
 * Obtiene información del cliente basada en User-Agent
 */
export function getClientInfo(event: any) {
  const userAgent = getHeader(event, 'user-agent') || 'Unknown'
  const clientIP = getHeader(event, 'x-forwarded-for') || getHeader(event, 'x-real-ip') || 'unknown'
  
  // Detectar tipo de cliente basado en User-Agent
  let clientId = 'web-app'
  if (userAgent.includes('Mobile') || userAgent.includes('Android') || userAgent.includes('iPhone')) {
    clientId = 'mobile-app'
  }
  
  return {
    clientId,
    userAgent,
    clientIP
  }
}

/**
 * Sanitiza datos del usuario para respuesta
 */
export function sanitizeUserForResponse(user: any) {
  const sanitized = user.toObject ? user.toObject() : user
  delete sanitized.password
  delete sanitized.__v
  
  // Normalizar _id a id para el frontend
  if (sanitized._id && !sanitized.id) {
    sanitized.id = sanitized._id.toString()
  }
  
  return sanitized
}
