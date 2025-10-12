import { defineEventHandler, readBody, createError } from 'h3'
import { connectToDatabase } from '../../../utils/database'
import { createSuccessResponse, withErrorHandling, HTTP_STATUS } from '../../../utils/response'
import { ForgotPasswordSchema, validateData } from '../../../utils/validation'
import { sendPasswordResetEmail } from '../../../utils/email'
import { User } from '../../../models'
import crypto from 'crypto'

export default defineEventHandler(async (event) => {
  console.log('AUTH - POST /auth/password/forgot - Solicitar reset de contraseña')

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
    const validation = validateData(ForgotPasswordSchema, body)
    if (!validation.success) {
      throw createError({
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        statusMessage: 'Error de validación',
        data: { errors: validation.errors }
      })
    }

    const { email } = validation.data

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar usuario por email
    const user = await User.findOne({ email })
    if (!user) {
      // Por seguridad, no revelamos si el email existe o no
      return createSuccessResponse({
        message: 'Si el email existe, se ha enviado un enlace de recuperación'
      }, 'Email de recuperación enviado')
    }

    // Generar token de reset seguro
    const resetToken = crypto.randomBytes(32).toString('hex')
    const resetExpires = new Date(Date.now() + 60 * 60 * 1000) // 1 hora

    // Guardar token en el usuario
    user.passwordResetToken = resetToken
    user.passwordResetExpires = resetExpires
    await user.save()

    // Generar enlace de reset
    const resetLink = `${process.env.NUXT_PUBLIC_BASE_URL || 'https://ulink.id'}/auth/reset-password?token=${resetToken}`

    // Enviar email de recuperación
    try {
      await sendPasswordResetEmail(email, user.name || 'Usuario', resetLink)
      console.log(`AUTH - Email de recuperación enviado a ${email}`)
    } catch (emailError) {
      console.error('Error enviando email de recuperación:', emailError)
      // Limpiar token si el email falla
      user.passwordResetToken = undefined
      user.passwordResetExpires = undefined
      await user.save()
      
      throw createError({
        statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        statusMessage: 'Error enviando email de recuperación'
      })
    }

    console.log(`AUTH - Solicitud de reset para ${email}`)

    return createSuccessResponse({
      message: 'Email de recuperación enviado'
    }, 'Email de recuperación enviado exitosamente')
  } catch (error) {
    console.error('Error in forgot password:', error)
    throw error
  }
})
