import { defineEventHandler, createError } from 'h3'
import { createSuccessResponse, withErrorHandling, HTTP_STATUS } from '../../utils/response'
import { extractTokenFromHeader, verifyAccessToken } from '../../utils/auth'

export default defineEventHandler(withErrorHandling(async (event) => {
  console.log('AUTH - POST /auth/logout - Logout de usuario')

  try {
    // Extraer y verificar access token
    const accessToken = extractTokenFromHeader(event)
    const decoded = verifyAccessToken(accessToken)
    
    console.log(`AUTH - Logout confirmado para usuario: ${decoded.sub}`)
    
    return createSuccessResponse(
      { message: 'Sesión cerrada exitosamente' },
      'Logout exitoso'
    )
  } catch (error) {
    // Si no hay token válido, aún permitir logout
    console.log('AUTH - Logout sin token válido')
    
    return createSuccessResponse(
      { message: 'Sesión cerrada exitosamente' },
      'Logout exitoso'
    )
  }
}))
