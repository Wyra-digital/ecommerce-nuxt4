import { connectToDatabase } from '../../utils/database'
import { QRCode } from '../../models/QRCode'
import { generateQRCode } from '../../utils/qr-generator'
import { createSuccessResponse, createErrorResponse } from '../../utils/response'
import { verifyAccessToken } from '../../utils/auth'
import { validateQRCreationData } from '../../utils/qr-validation'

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
    const { originalUrl, title, description, expiresAt } = body

    // Validar datos de creación
    const validation = validateQRCreationData({ originalUrl, title, description })
    if (!validation.valid) {
      return createErrorResponse('Datos de creación inválidos', validation.errors, 400)
    }

    // Conectar a la base de datos
    await connectToDatabase()

    // Crear nuevo QR para el usuario autenticado
    const code = generateQRCode()

    const qrCode = new QRCode({
      code,
      originalUrl,
      title: title || undefined,
      description: description || undefined,
      visits: 0,
      isActive: true,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
      userId: decoded.sub // Asignar al usuario autenticado
    })

    // Guardar en la base de datos
    await qrCode.save()

    // Retornar respuesta exitosa
    return createSuccessResponse({
      qr: {
        code: qrCode.code,
        originalUrl: qrCode.originalUrl,
        title: qrCode.title,
        description: qrCode.description,
        shortUrl: `https://ulink.id/${qrCode.code}`,
        visits: qrCode.visits,
        createdAt: qrCode.createdAt,
        expiresAt: qrCode.expiresAt,
        userId: qrCode.userId
      }
    }, 'QR creado exitosamente')

  } catch (error) {
    console.error('Error creando QR de usuario:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})
