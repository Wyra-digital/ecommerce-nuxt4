import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { User } from '../../models/User'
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

    // Leer body de la petición
    const body = await readBody(event) as any
    const { qrCode } = body
    
    if (!qrCode) {
      return createErrorResponse('Código QR requerido', [], 400)
    }

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el QR anónimo
    const qr = await QRCode.findOne({ 
      code: qrCode,
      userId: { $exists: false } // Solo QRs anónimos
    })
    
    if (!qr) {
      return createErrorResponse('QR no encontrado o ya tiene propietario', [], 404)
    }

    // Verificar que el usuario existe
    const user = await User.findById(decoded.sub)
    if (!user) {
      return createErrorResponse('Usuario no encontrado', [], 404)
    }

    // Transferir el QR al usuario
    qr.userId = decoded.sub
    await qr.save()

    // Retornar respuesta exitosa
    return createSuccessResponse({
      qr: {
        code: qr.code,
        originalUrl: qr.originalUrl,
        title: qr.title,
        description: qr.description,
        visits: qr.visits,
        userId: qr.userId,
        createdAt: qr.createdAt
      }
    }, 'QR transferido exitosamente')

  } catch (error) {
    console.error('Error transfiriendo QR:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})
