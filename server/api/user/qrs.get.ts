import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { authenticateToken } from '../../utils/middleware'

export default defineEventHandler(async (event) => {
  try {
    // Autenticar usuario
    const user = await authenticateToken(event)
    
    // Conectar a la base de datos
    await connectToDatabase()
    
    // Buscar QRs del usuario
    const qrs = await QRCode.find({ 
      userId: user.id,
      isActive: true 
    }).sort({ createdAt: -1 })
    
    // Formatear respuesta
    const formattedQRs = qrs.map(qr => ({
      code: qr.code,
      originalUrl: qr.originalUrl,
      title: qr.title,
      description: qr.description,
      shortUrl: `${process.env.NUXT_PUBLIC_BASE_URL || 'https://ulink.id'}/${qr.code}`,
      visits: qr.visits || 0,
      createdAt: qr.createdAt,
      userId: qr.userId
    }))
    
    return {
      success: true,
      qrs: formattedQRs,
      total: formattedQRs.length
    }
    
  } catch (error: any) {
    console.error('Error obteniendo QRs del usuario:', error)
    
    // Si es un error de autenticación, lo re-lanzamos
    if (error.statusCode === 401) {
      throw error
    }
    
    // Error interno del servidor
    throw createError({
      statusCode: 500,
      statusMessage: 'Error interno del servidor'
    })
  }
})
