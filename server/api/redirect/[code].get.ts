import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { isValidQRCode, sanitizeQRCode } from '../../utils/qr-validation'

export default defineEventHandler(async (event) => {
  try {
    // Obtener el código del QR de los parámetros de la URL
    const rawCode = getRouterParam(event, 'code')
    
    if (!rawCode) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Recurso no disponible'
      })
    }

    // Validar código QR
    if (!isValidQRCode(rawCode)) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Recurso no disponible'
      })
    }

    const qrCode = sanitizeQRCode(rawCode)

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el QR en la base de datos
    const qr = await QRCode.findOne({ code: qrCode })
    
    // Verificaciones de seguridad unificadas
    // No revelar información específica para evitar enumeración
    if (!qr || !qr.isActive || (qr.expiresAt && new Date() > new Date(qr.expiresAt))) {
      throw createError({
        statusCode: 404,
        statusMessage: 'Recurso no disponible'
      })
    }

    // Incrementar el contador de visitas
    await QRCode.updateOne(
      { _id: qr._id },
      { 
        $inc: { visits: 1 },
        $set: { lastVisitedAt: new Date() }
      }
    )

    // Obtener información adicional de la petición para analytics
    const userAgent = getHeader(event, 'user-agent') || ''
    const referer = getHeader(event, 'referer') || ''
    const ip = getHeader(event, 'x-forwarded-for') || getHeader(event, 'x-real-ip') || ''

    // Log de la visita (opcional - para analytics avanzados)
    console.log(`QR Visit: ${qrCode} -> ${qr.originalUrl} (IP: ${ip}, Referer: ${referer})`)

    // Redirigir directamente a la URL destino
    return sendRedirect(event, qr.originalUrl, 302)

  } catch (error: any) {
    console.error('Error en redirección QR:', error)
    
    // Si es un error de createError, lo re-lanzamos
    if (error.statusCode) {
      throw error
    }
    
    // Error interno del servidor
    throw createError({
      statusCode: 500,
      statusMessage: 'Error interno del servidor'
    })
  }
})
