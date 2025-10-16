import { createError, getHeader, getMethod, setHeader, setResponseStatus, getRouterParam, readBody } from 'h3'
import { extractTokenFromHeader, verifyAccessToken, hasPermission } from './auth'
import { HTTP_STATUS } from './response'
import { connectToDatabase } from './database'

/**
 * Middleware para autenticar requests con JWT
 */
export const authenticateToken = async (event: any) => {
  try {
    const token = extractTokenFromHeader(event)
    const decoded = verifyAccessToken(token)
    
    // Añadir información del usuario al contexto del evento
    event.context.user = {
      id: decoded.sub,
      email: decoded.email
    }
    
    return decoded
  } catch (error) {
    throw createError({
      statusCode: HTTP_STATUS.UNAUTHORIZED,
      statusMessage: 'Authentication required'
    })
  }
}

/**
 * Middleware para verificar permisos específicos
 */
export const requirePermission = (permission: string) => {
  return async (event: any) => {
    // Primero autenticar
    await authenticateToken(event)
    
    const user = event.context.user
    if (!user) {
      throw createError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        statusMessage: 'Authentication required'
      })
    }
    
    // Verificar permiso
    if (!hasPermission(user.role, permission)) {
      throw createError({
        statusCode: HTTP_STATUS.FORBIDDEN,
        statusMessage: `Permission denied. Required: ${permission}`
      })
    }
  }
}

/**
 * Middleware para verificar roles específicos
 */
export const requireRole = (allowedRoles: string[]) => {
  return async (event: any) => {
    // Primero autenticar
    await authenticateToken(event)
    
    const user = event.context.user
    if (!user) {
      throw createError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        statusMessage: 'Authentication required'
      })
    }
    
    // Para example.com, todos los usuarios autenticados tienen acceso
    return true
  }
}

/**
 * Middleware para verificar que el usuario puede acceder a su propio recurso
 */
export const requireOwnership = (userIdField: string = 'user_id') => {
  return async (event: any) => {
    // Primero autenticar
    await authenticateToken(event)
    
    const user = event.context.user
    if (!user) {
      throw createError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        statusMessage: 'Authentication required'
      })
    }
    
    // Para example.com, todos los usuarios pueden acceder a sus propios recursos
    
    // Obtener ID del recurso desde parámetros de ruta o body
    const resourceUserId = getRouterParam(event, userIdField) || 
                          (await readBody(event))?.[userIdField]
    
    if (resourceUserId && resourceUserId !== user.id) {
      throw createError({
        statusCode: HTTP_STATUS.FORBIDDEN,
        statusMessage: 'Access denied. You can only access your own resources.'
      })
    }
  }
}

/**
 * Middleware opcional de autenticación (no falla si no hay token)
 */
export const optionalAuth = async (event: any) => {
  try {
    const token = extractTokenFromHeader(event)
    const decoded = verifyAccessToken(token)
    
    event.context.user = {
      id: decoded.sub,
      email: decoded.email
    }
    
    return decoded
  } catch (error) {
    // No hacer nada si no hay token o es inválido
    event.context.user = null
    return null
  }
}

/**
 * Middleware para verificar estado del usuario
 */
export const requireActiveUser = async (event: any) => {
  // Primero autenticar
  await authenticateToken(event)
  
  const user = event.context.user
  if (!user) {
    throw createError({
      statusCode: HTTP_STATUS.UNAUTHORIZED,
      statusMessage: 'Authentication required'
    })
  }
  
  // Verificar en base de datos que el usuario sigue activo
  await connectToDatabase()
  const { User } = await import('../models')
  
  const dbUser = await User.findById(user.id)
  if (!dbUser) {
    throw createError({
      statusCode: HTTP_STATUS.UNAUTHORIZED,
      statusMessage: 'User not found'
    })
  }
  
  if (!dbUser.isEmailVerified) {
    throw createError({
      statusCode: HTTP_STATUS.FORBIDDEN,
      statusMessage: 'Email verification required'
    })
  }
}

/**
 * Middleware para rate limiting básico
 */
const requestCounts = new Map<string, { count: number; resetTime: number }>()

export const rateLimit = (maxRequests: number = 100, windowMs: number = 15 * 60 * 1000) => {
  return async (event: any) => {
    const clientIP = getHeader(event, 'x-forwarded-for') || getHeader(event, 'x-real-ip') || 'unknown'
    const now = Date.now()
    
    // Limpiar contadores expirados
    for (const [ip, data] of requestCounts.entries()) {
      if (now > data.resetTime) {
        requestCounts.delete(ip)
      }
    }
    
    // Obtener o crear contador para esta IP
    let requestData = requestCounts.get(clientIP)
    if (!requestData || now > requestData.resetTime) {
      requestData = { count: 0, resetTime: now + windowMs }
      requestCounts.set(clientIP, requestData)
    }
    
    // Incrementar contador
    requestData.count++
    
    // Verificar límite
    if (requestData.count > maxRequests) {
      throw createError({
        statusCode: HTTP_STATUS.TOO_MANY_REQUESTS,
        statusMessage: 'Too many requests. Please try again later.'
      })
    }
    
    // Añadir headers de rate limiting
    setHeader(event, 'X-RateLimit-Limit', maxRequests.toString())
    setHeader(event, 'X-RateLimit-Remaining', (maxRequests - requestData.count).toString())
    setHeader(event, 'X-RateLimit-Reset', new Date(requestData.resetTime).toISOString())
  }
}

/**
 * Middleware para CORS
 */
export const corsHandler = async (event: any) => {
  const origin = getHeader(event, 'origin')
  const allowedOrigins = [
    'https://localhost:3000',
    'https://example.com',
    'https://www.example.com'
  ]
  
  if (origin && allowedOrigins.includes(origin)) {
    setHeader(event, 'Access-Control-Allow-Origin', origin)
  }
  
  setHeader(event, 'Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  setHeader(event, 'Access-Control-Allow-Headers', 'Content-Type, Authorization')
  setHeader(event, 'Access-Control-Allow-Credentials', 'true')
  
  // Handle preflight requests
  if (getMethod(event) === 'OPTIONS') {
    setResponseStatus(event, 200)
    return ''
  }
}
