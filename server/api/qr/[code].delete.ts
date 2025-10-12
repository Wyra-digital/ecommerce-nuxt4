import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { User } from '../../models/User'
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

    // Obtener el código del QR
    const rawCode = getRouterParam(event, 'code')
    
    if (!rawCode) {
      return createErrorResponse('Código QR requerido', [], 400)
    }

    // Validar y sanitizar el código
    if (!isValidQRCode(rawCode)) {
      return createErrorResponse('Código QR inválido', [], 400)
    }

    const code = sanitizeQRCode(rawCode)

    // Leer body de la petición (password es opcional)
    const body = await readBody(event) as { password?: string }

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el QR y verificar que pertenece al usuario
    const qr = await QRCode.findOne({ 
      code,
      userId: decoded.sub
    })
    
    if (!qr) {
      return createErrorResponse('QR no encontrado o no tienes permisos para eliminarlo', [], 404)
    }

    // Si se proporciona contraseña, verificarla
    if (body.password) {
      const user = await User.findById(decoded.sub)
      if (user && user.password) {
        const bcrypt = await import('bcryptjs')
        const isValidPassword = await bcrypt.compare(body.password, user.password)
        
        if (!isValidPassword) {
          return createErrorResponse('Contraseña incorrecta', [], 401)
        }
      }
    }

    // Eliminar el QR
    await QRCode.deleteOne({ _id: qr._id })

    return createSuccessResponse({
      deletedQR: {
        code: qr.code,
        originalUrl: qr.originalUrl,
        title: qr.title
      }
    }, 'QR eliminado exitosamente')

  } catch (error) {
    console.error('Error eliminando QR:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})

