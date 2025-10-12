import { defineEventHandler, getHeader, createError } from 'h3'
import { verifyAccessToken } from '../../utils/auth'
import { connectToDatabase } from '../../utils/database'
import { User } from '../../models'

// Función para parsear cookies manualmente
function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {}
  return cookieHeader.split(';').reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split('=')
    if (key && value) acc[key] = decodeURIComponent(value)
    return acc
  }, {} as Record<string, string>)
}

export default defineEventHandler(async (event) => {
  try {
    // Obtener el token desde cookies o Authorization header
    const cookieHeader = getHeader(event, 'cookie')
    const cookies = parseCookies(cookieHeader)
    const token = cookies.token || getHeader(event, 'authorization')?.replace('Bearer ', '')

    if (!token) {
      throw createError({
        statusCode: 401,
        message: 'Token de autenticación requerido'
      })
    }

    const decoded = verifyAccessToken(token)
    if (!decoded) {
      throw createError({
        statusCode: 401,
        message: 'Token inválido'
      })
    }

    const userId = decoded.sub

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el usuario
    const user = await User.findById(userId)

    if (!user) {
      throw createError({
        statusCode: 404,
        message: 'Usuario no encontrado'
      })
    }

    // Verificar si tiene contraseña
    const hasPassword = !!(user.password && user.password !== '')
    
    // Por ahora, si tiene contraseña asumimos que es usuario 'email'
    // Si no tiene contraseña, asumimos que es usuario OAuth
    const authProvider = hasPassword ? 'email' : 'google'

    return {
      hasPassword,
      authProvider
    }
  } catch (error) {
    console.error('Error obteniendo estado de cuenta:', error)

    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }

    throw createError({
      statusCode: 500,
      message: error instanceof Error ? error.message : 'Error al obtener estado de cuenta.'
    })
  }
})

