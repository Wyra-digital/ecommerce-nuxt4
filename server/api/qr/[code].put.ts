import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { verifyAccessToken } from '../../utils/auth'
import { createSuccessResponse, createErrorResponse } from '../../utils/response'
import { isValidQRCode, sanitizeQRCode, validateQRUpdateData } from '../../utils/qr-validation'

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

    // Leer body de la petición
    const body = await readBody(event) as {
      title?: string
      description?: string
      originalUrl?: string
      isActive?: boolean
      expiresAt?: string
    }

    // Validar datos de actualización
    const validation = validateQRUpdateData(body)
    if (!validation.valid) {
      return createErrorResponse('Datos de actualización inválidos', validation.errors, 400)
    }

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el QR y verificar que pertenece al usuario
    const qr = await QRCode.findOne({ 
      code,
      userId: decoded.sub
    })
    
    if (!qr) {
      return createErrorResponse('QR no encontrado o no tienes permisos para editarlo', [], 404)
    }

    // Preparar datos para actualizar
    const updateData: Record<string, unknown> = {}
    
    if (body.title !== undefined) updateData.title = body.title
    if (body.description !== undefined) updateData.description = body.description
    if (body.originalUrl !== undefined) updateData.originalUrl = body.originalUrl
    if (body.isActive !== undefined) updateData.isActive = body.isActive
    if (body.expiresAt !== undefined) {
      updateData.expiresAt = body.expiresAt ? new Date(body.expiresAt) : null
    }

    // Actualizar el QR
    const updatedQR = await QRCode.findByIdAndUpdate(
      qr._id,
      updateData,
      { new: true, runValidators: true }
    )

    if (!updatedQR) {
      return createErrorResponse('Error actualizando QR', [], 500)
    }

    // Retornar QR actualizado
    return createSuccessResponse({
      qr: {
        _id: updatedQR._id,
        code: updatedQR.code,
        originalUrl: updatedQR.originalUrl,
        shortUrl: `https://ulink.id/${updatedQR.code}`,
        title: updatedQR.title,
        description: updatedQR.description,
        visits: updatedQR.visits,
        isActive: updatedQR.isActive,
        expiresAt: updatedQR.expiresAt,
        lastVisitedAt: updatedQR.lastVisitedAt,
        createdAt: updatedQR.createdAt,
        updatedAt: updatedQR.updatedAt,
        userId: updatedQR.userId
      }
    }, 'QR actualizado exitosamente')

  } catch (error) {
    console.error('Error actualizando QR:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})

