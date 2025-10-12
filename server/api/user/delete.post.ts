import { defineEventHandler, readBody, getHeader, createError } from 'h3'
import { User } from '../../models/User'
import { QRCode } from '../../models/QRCode'
import { verifyAccessToken } from '../../utils/auth'
import { connectToDatabase } from '../../utils/database'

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
    // Conectar a la base de datos
    await connectToDatabase()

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
    
    // Verificar el token
    const decoded = verifyAccessToken(token)
    
    if (!decoded) {
      throw createError({
        statusCode: 401,
        message: 'Token inválido'
      })
    }
    
    // Buscar el usuario en la base de datos
    const user = await User.findById(decoded.sub)
    if (!user) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Usuario no encontrado'
      })
    }

    const body = await readBody(event) as { password?: string }
    const { password } = body

    // Si el usuario tiene contraseña, verificar que la proporcione
    if (user.password && user.password !== '') {
      if (!password) {
        throw createError({
          statusCode: 400,
          statusMessage: 'Se requiere contraseña para eliminar la cuenta'
        })
      }

      // Verificar contraseña
      const isPasswordValid = await user.comparePassword(password)
      if (!isPasswordValid) {
        throw createError({
          statusCode: 401,
          statusMessage: 'Contraseña incorrecta'
        })
      }
    }

    // Eliminar todos los QRs del usuario
    await QRCode.deleteMany({ userId: user._id })

    // Eliminar el usuario
    await User.findByIdAndDelete(user._id)

    return {
      success: true,
      message: 'Cuenta eliminada exitosamente'
    }

  } catch (error) {
    console.error('Error eliminando cuenta:', error)
    
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }
    
    throw createError({
      statusCode: 500,
      message: error instanceof Error ? error.message : 'Error al eliminar la cuenta'
    })
  }
})
