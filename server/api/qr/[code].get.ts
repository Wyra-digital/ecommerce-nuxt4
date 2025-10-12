import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { verifyAccessToken } from '../../utils/auth'
import { createSuccessResponse, createErrorResponse } from '../../utils/response'
import { isValidQRCode, sanitizeQRCode } from '../../utils/qr-validation'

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

    // Obtener el código del QR de los parámetros de la ruta
    const rawCode = getRouterParam(event, 'code')
    
    if (!rawCode) {
      return createErrorResponse('Código QR requerido', [], 400)
    }

    // Validar y sanitizar el código
    if (!isValidQRCode(rawCode)) {
      return createErrorResponse('Código QR inválido', [], 400)
    }

    const code = sanitizeQRCode(rawCode)

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el QR por código y verificar que pertenece al usuario
    const qr = await QRCode.findOne({
      code,
      userId: decoded.sub
    })
    
    if (!qr) {
      return createErrorResponse('QR no encontrado o no tienes permisos para verlo', [], 404)
    }

    // Retornar el QR
    return createSuccessResponse({
      qr: {
        _id: qr._id,
        code: qr.code,
        originalUrl: qr.originalUrl,
        shortUrl: `https://ulink.id/${qr.code}`,
        title: qr.title,
        description: qr.description,
        visits: qr.visits,
        isActive: qr.isActive,
        expiresAt: qr.expiresAt,
        lastVisitedAt: qr.lastVisitedAt,
        createdAt: qr.createdAt,
        updatedAt: qr.updatedAt,
        userId: qr.userId
      }
    }, 'QR obtenido exitosamente')

  } catch (error) {
    console.error('Error obteniendo QR:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})

