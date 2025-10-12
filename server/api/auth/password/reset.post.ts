import { defineEventHandler, readBody, createError } from 'h3'
import { connectToDatabase } from '../../../utils/database'
import { createSuccessResponse, withErrorHandling, HTTP_STATUS } from '../../../utils/response'
import { ResetPasswordSchema, validateData } from '../../../utils/validation'
import { User } from '../../../models'
import { sendPasswordChangedEmail } from '../../../utils/email'

export default defineEventHandler(async (event) => {
  console.log('AUTH - POST /auth/password/reset - Reset de contraseña')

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
    const validation = validateData(ResetPasswordSchema, body)
    if (!validation.success) {
      throw createError({
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        statusMessage: 'Error de validación',
        data: { errors: validation.errors }
      })
    }

    const { token, password } = validation.data

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar usuario por token de reset
    const user = await User.findOne({
      passwordResetToken: token,
      passwordResetExpires: { $gt: new Date() }
    })

    if (!user) {
      throw createError({
        statusCode: HTTP_STATUS.BAD_REQUEST,
        statusMessage: 'Token de reset inválido o expirado'
      })
    }

    // Actualizar contraseña
    user.password = password
    user.passwordResetToken = undefined
    user.passwordResetExpires = undefined
    await user.save()

    // Enviar email de confirmación
    try {
      await sendPasswordChangedEmail(user.email, user.name || 'Usuario')
      console.log(`AUTH - Email de confirmación enviado a: ${user.email}`)
    } catch (emailError) {
      console.error('Error enviando email de confirmación:', emailError)
      // No fallar el proceso si el email falla
    }

    console.log(`AUTH - Contraseña restablecida para usuario: ${user._id}`)

    return createSuccessResponse({
      message: 'Contraseña restablecida exitosamente'
    }, 'Contraseña restablecida exitosamente')
  } catch (error) {
    console.error('Error in reset password:', error)
    throw error
  }
})
