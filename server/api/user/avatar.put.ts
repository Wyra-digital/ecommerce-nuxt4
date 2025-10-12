import { defineEventHandler, readBody, getHeader } from 'h3'
import { verifyAccessToken } from '../../utils/auth'
import { connectToDatabase } from '../../utils/database'
import { User } from '../../models/User'

// Función para parsear cookies manualmente
function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  if (!cookieHeader) return {}
  return cookieHeader.split(';').reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split('=')
    if (key && value) acc[key] = decodeURIComponent(value)
    return acc
  }, {} as Record<string, string>)
}

interface UpdateAvatarBody {
  avatar: string
}

export default defineEventHandler(async (event) => {
  try {
    // Verificar autenticación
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

    // Leer el body
    const body = await readBody<UpdateAvatarBody>(event)

    if (typeof body.avatar !== 'string') {
      throw createError({
        statusCode: 400,
        message: 'URL de avatar inválida'
      })
    }

    // Limpiar parámetros de timestamp de la URL para evitar guardar URLs temporales
    const cleanAvatarUrl = body.avatar.split('?')[0]

    // Conectar a la base de datos
    await connectToDatabase()

    // Actualizar el avatar del usuario
    const user = await User.findByIdAndUpdate(
      userId,
      { avatar: cleanAvatarUrl },
      { new: true }
    )

    if (!user) {
      throw createError({
        statusCode: 404,
        message: 'Usuario no encontrado'
      })
    }

    return {
      success: true,
      avatar: user.avatar
    }
  } catch (error) {
    console.error('Error actualizando avatar:', error)
    
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }
    
    throw createError({
      statusCode: 500,
      message: error instanceof Error ? error.message : 'Error al actualizar el avatar.'
    })
  }
})
