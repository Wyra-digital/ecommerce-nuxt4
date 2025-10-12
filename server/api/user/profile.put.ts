import { connectToDatabase } from '../../utils/database'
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
    const { name, email, phone, qrAlerts, promotional } = body

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar el usuario
    const user = await User.findById(decoded.sub)
    
    if (!user) {
      return createErrorResponse('Usuario no encontrado', [], 404)
    }

    // Preparar datos para actualizar
    const updateData: Record<string, any> = {}
    
    if (name !== undefined) updateData.name = name
    if (email !== undefined) updateData.email = email
    if (phone !== undefined) updateData.phone = phone
    if (qrAlerts !== undefined) updateData.qrAlerts = qrAlerts
    if (promotional !== undefined) updateData.promotional = promotional

    // Actualizar el usuario
    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      updateData,
      { new: true, runValidators: true }
    )

    if (!updatedUser) {
      return createErrorResponse('Error actualizando usuario', [], 500)
    }

    // Retornar usuario actualizado
    return createSuccessResponse({
      user: {
        _id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        phone: (updatedUser as any).phone,
        avatar: updatedUser.avatar,
        qrAlerts: (updatedUser as any).qrAlerts,
        promotional: (updatedUser as any).promotional,
        createdAt: updatedUser.createdAt,
        updatedAt: updatedUser.updatedAt
      }
    }, 'Perfil actualizado exitosamente')

  } catch (error) {
    console.error('Error actualizando perfil:', error)
    return createErrorResponse('Error interno del servidor', [], 500)
  }
})
