import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { generateQRCode } from '../../utils/qr-generator'
import { createSuccessResponse, createErrorResponse } from '../../utils/response'

// Función simple de validación de URL
const validateUrl = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export default defineEventHandler(async (event) => {
  try {
    // Conectar a la base de datos
    await connectToDatabase()
    
    // Leer body de la petición
    const body = await readBody(event) as any
    const { originalUrl, title, description, expiresAt } = body
    
    // Validar URL
    if (!originalUrl || !validateUrl(originalUrl)) {
      return createErrorResponse('URL inválida', [], 400)
    }
    
    // Buscar QR existente para la misma URL
    const existingQR = await QRCode.findOne({ 
      originalUrl,
      isActive: true,
      userId: { $exists: false } // Solo QRs anónimos
    })
    
    let qrCode
    
    if (existingQR) {
      // Si existe, usar el QR existente
      qrCode = existingQR
    } else {
      // Si no existe, crear uno nuevo
      const code = generateQRCode()
      
      qrCode = new QRCode({
        code,
        originalUrl,
        title: title || undefined,
        description: description || undefined,
        visits: 0,
        isActive: true,
        expiresAt: expiresAt ? new Date(expiresAt) : undefined
        // No asignar userId - QR anónimo
      })
      
      // Guardar en la base de datos
      await qrCode.save()
    }
    
    // Retornar respuesta exitosa
    return createSuccessResponse({
      isNew: !existingQR,
      qr: {
        code: qrCode.code,
        originalUrl: qrCode.originalUrl,
        title: qrCode.title,
        description: qrCode.description,
        shortUrl: `https://ulink.id/${qrCode.code}`,
        visits: qrCode.visits,
        createdAt: qrCode.createdAt,
        expiresAt: qrCode.expiresAt
      },
      upsell: {
        message: '¿Quieres guardar y gestionar tus QR?',
        benefits: [
          'Ve estadísticas de escaneos',
          'Edita sin cambiar el código',
          'Guarda todos tus QR',
          'Recibe notificaciones de escaneos'
        ]
      }
    }, 'QR creado exitosamente')
    
  } catch (error) {
    console.error('Error creando QR anónimo:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})
