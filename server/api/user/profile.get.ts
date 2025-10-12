import { connectToDatabase } from '../../utils/database'
import { User } from '../../models/User'
import { QRCode } from '../../models/QRCode'
import { verifyAccessToken } from '../../utils/auth'
import { createSuccessResponse, createErrorResponse } from '../../utils/response'

export default defineEventHandler(async (event) => {
  try {
    // Verificar autenticación
    const token = getCookie(event, 'token') || getHeader(event, 'authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return createErrorResponse('Token de autenticación requerido', [], 401)
    }

    const decoded = verifyAccessToken(token)
    if (!decoded) {
      return createErrorResponse('Token inválido', [], 401)
    }

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el usuario
    const user = await User.findById(decoded.sub)
    
    if (!user) {
      return createErrorResponse('Usuario no encontrado', [], 404)
    }

    // Obtener estadísticas del usuario
    const stats = await QRCode.aggregate([
      { $match: { userId: decoded.sub } },
      {
        $group: {
          _id: null,
          totalQRs: { $sum: 1 },
          totalVisits: { $sum: '$visits' },
          activeQRs: {
            $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] }
          },
          inactiveQRs: {
            $sum: { $cond: [{ $eq: ['$isActive', false] }, 1, 0] }
          }
        }
      }
    ])

    const statistics = stats[0] || {
      totalQRs: 0,
      totalVisits: 0,
      activeQRs: 0,
      inactiveQRs: 0
    }

    // Retornar información del usuario
    return createSuccessResponse({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: (user as any).phone,
        avatar: user.avatar,
        qrAlerts: (user as any).qrAlerts,
        promotional: (user as any).promotional,
        hasPassword: !!user.password && user.password.length > 0,
        authProvider: user.authProvider || 'local',
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      },
      statistics
    }, 'Perfil obtenido exitosamente')

  } catch (error) {
    console.error('Error obteniendo perfil:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})
