import { connectToDatabase } from '../../utils/database'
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

    // Obtener parámetros de consulta
    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 10
    const sortBy = (query.sortBy as string) || 'createdAt'
    const sortOrder = (query.sortOrder as string) === 'asc' ? 1 : -1
    const search = query.search as string

    // Conectar a la base de datos
    await connectToDatabase()

    // Construir filtros
    const filters: Record<string, unknown> = {
      userId: decoded.sub
    }

    // Agregar búsqueda si se proporciona
    if (search) {
      filters.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { originalUrl: { $regex: search, $options: 'i' } }
      ]
    }

    // Calcular skip para paginación
    const skip = (page - 1) * limit

    // Obtener QRs con paginación
    const qrs = await QRCode.find(filters)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit)
      .lean()

    // Contar total de QRs
    const total = await QRCode.countDocuments(filters)

    // Calcular estadísticas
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

    // Retornar lista de QRs
    return createSuccessResponse({
      qrs: qrs.map(qr => ({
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
        updatedAt: qr.updatedAt
      })),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      },
      statistics
    }, 'QRs obtenidos exitosamente')

  } catch (error) {
    console.error('Error obteniendo lista de QRs:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})
