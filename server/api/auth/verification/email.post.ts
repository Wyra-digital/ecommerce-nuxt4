import { defineEventHandler, readBody, createError } from 'h3'
import { connectToDatabase } from '../../../utils/database'
import { createSuccessResponse, withErrorHandling, HTTP_STATUS } from '../../../utils/response'
import { EmailVerificationSchema, validateData } from '../../../utils/validation'
import { User } from '../../../models'

export default defineEventHandler(async (event) => {
  console.log('AUTH - POST /auth/verification/email - Verificar email')

  try {
    // Leer el body usando el método de Node.js
    const body = await new Promise((resolve, reject) => {
      let data = ''
      event.node.req.on('data', (chunk) => {
        data += chunk
      })
      event.node.req.on('end', () => {
        try {
          resolve(JSON.parse(data))
        } catch (error) {
          reject(error)
        }
      })
      event.node.req.on('error', reject)
    })

    // Validar datos de entrada
    const validation = validateData(EmailVerificationSchema, body)
    if (!validation.success) {
      throw createError({
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        statusMessage: 'Error de validación',
        data: { errors: validation.errors }
      })
    }

    const { email, code } = validation.data

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar usuario por email
    const user = await User.findOne({ email })
    if (!user) {
      throw createError({
        statusCode: HTTP_STATUS.NOT_FOUND,
        statusMessage: 'Usuario no encontrado'
      })
    }

    // Verificar si ya está verificado
    if (user.isEmailVerified) {
      return createSuccessResponse({
        user: {
          id: user._id,
          email: user.email,
          isEmailVerified: true
        }
      }, 'Email ya verificado')
    }

    // TODO: Implementar verificación real del código
    // Por ahora, aceptamos cualquier código de 6 dígitos
    if (!/^\d{6}$/.test(code)) {
      throw createError({
        statusCode: HTTP_STATUS.BAD_REQUEST,
        statusMessage: 'Formato de código de verificación inválido'
      })
    }

    // Marcar email como verificado
    user.isEmailVerified = true
    await user.save()

    console.log(`AUTH - Email verificado para usuario: ${user._id}`)

    return createSuccessResponse({
      user: {
        id: user._id,
        email: user.email,
        isEmailVerified: user.isEmailVerified
      }
    }, 'Email verificado exitosamente')
  } catch (error) {
    console.error('Error in email verification:', error)
    throw error
  }
})
