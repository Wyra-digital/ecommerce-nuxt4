import { getHeader, setHeader } from 'h3'

/**
 * Configurar CORS basado en el cliente API registrado
 */
export function configureCORS(event: any) {
  const origin = getHeader(event, 'origin')
  const apiClient = event.context.apiClient
  
  // Orígenes permitidos por defecto (desarrollo)
  const defaultAllowedOrigins = [
    'https://localhost:3000',
    'https://localhost:3001', 
    'https://127.0.0.1:3000',
    'https://example.com',
    'https://www.example.com'
  ]
  
  // Si hay un cliente API registrado, usar sus orígenes permitidos
  let allowedOrigins = defaultAllowedOrigins
  if (apiClient && apiClient.allowedOrigins && apiClient.allowedOrigins.length > 0) {
    allowedOrigins = apiClient.allowedOrigins
  }
  
  // Verificar si el origen está permitido
  const isOriginAllowed = !origin || 
    allowedOrigins.includes('*') || 
    allowedOrigins.includes(origin)
  
  if (isOriginAllowed && origin) {
    setHeader(event, 'Access-Control-Allow-Origin', origin)
  } else if (allowedOrigins.includes('*')) {
    setHeader(event, 'Access-Control-Allow-Origin', '*')
  }
  
  // Headers CORS estándar
  setHeader(event, 'Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS')
  setHeader(event, 'Access-Control-Allow-Headers', 
    'Content-Type,Authorization,X-API-Key,X-API-Secret,X-Requested-With'
  )
  setHeader(event, 'Access-Control-Allow-Credentials', 'true')
  setHeader(event, 'Access-Control-Max-Age', '86400') // 24 horas
  
  // Headers expuestos al cliente
  setHeader(event, 'Access-Control-Expose-Headers', 
    'X-Rate-Limit-Limit,X-Rate-Limit-Remaining,X-Rate-Limit-Reset,X-API-Version'
  )
}

/**
 * Manejar solicitudes OPTIONS (preflight)
 */
export function handlePreflight(event: any) {
  if (event.node.req.method === 'OPTIONS') {
    configureCORS(event)
    
    // Respuesta vacía para preflight
    event.node.res.statusCode = 204
    event.node.res.end()
    return true
  }
  return false
}

/**
 * Middleware CORS completo
 */
export function corsMiddleware(event: any) {
  // Manejar preflight
  if (handlePreflight(event)) {
    return
  }
  
  // Configurar CORS para todas las respuestas
  configureCORS(event)
}
