import { connectToDatabase } from '../../utils/database'
import { User } from '../../models/User'
import { verifyAccessToken } from '../../utils/auth'
import { createSuccessResponse, createErrorResponse } from '../../utils/response'

export default defineEventHandler(async (event) => {
  try {
    // Obtener token de autorización
    const token = getCookie(event, 'token') || getHeader(event, 'authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return createErrorResponse('Token de autenticación requerido', [], 401)
    }

    // Verificar token
    const decoded = verifyAccessToken(token)
    if (!decoded) {
      return createErrorResponse('Token inválido', [], 401)
    }

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar usuario
    const user = await User.findById(decoded.sub)
    if (!user) {
      return createErrorResponse('Usuario no encontrado', [], 404)
    }

    // Retornar información del usuario
    return createSuccessResponse({
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        isEmailVerified: user.isEmailVerified
      }
    }, 'Perfil obtenido exitosamente')

  } catch (error) {
    console.error('Error obteniendo perfil:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})
