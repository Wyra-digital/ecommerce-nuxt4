import { defineEventHandler, readBody, createError } from 'h3'
import { connectToDatabase } from '../../../utils/database'
import { createSuccessResponse, withErrorHandling, HTTP_STATUS } from '../../../utils/response'
import { generateVerificationCode } from '../../../utils/auth'
import { User } from '../../../models'
import { z } from 'zod'
import { validateData } from '../../../utils/validation'

// Esquema de validación para reenvío
const ResendVerificationSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase()
})

export default defineEventHandler(async (event) => {
  console.log('AUTH - POST /auth/verification/resend - Reenviar código de verificación')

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
    const validation = validateData(ResendVerificationSchema, body)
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
        message: 'Si el email existe, se ha enviado un código de verificación'
      }, 'Código de verificación enviado')
    }

    // Verificar si ya está verificado
    if (user.isEmailVerified) {
      throw createError({
        statusCode: HTTP_STATUS.BAD_REQUEST,
        statusMessage: 'Email ya verificado'
      })
    }

    // Generar nuevo código de verificación
    const verificationCode = generateVerificationCode()

    // TODO: Implementar almacenamiento del código y envío de email
    console.log(`AUTH - Código de verificación generado para ${email}: ${verificationCode}`)

    return createSuccessResponse({
      message: 'Código de verificación enviado a tu email'
    }, 'Código de verificación enviado exitosamente')
  } catch (error) {
    console.error('Error in resend verification:', error)
    throw error
  }
})
