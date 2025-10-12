import { defineEventHandler, createError, setResponseStatus } from 'h3'
import { connectToDatabase } from '../../utils/database'
import { createSuccessResponse, HTTP_STATUS } from '../../utils/response'
import { generateAccessToken, generateRefreshToken, sanitizeUserForResponse } from '../../utils/auth'
import { RegisterSchema, validateData } from '../../utils/validation'
import { sendWelcomeEmail } from '../../utils/email'
import { User } from '../../models'

export default defineEventHandler(async (event) => {
  console.log('AUTH - POST /auth/register - Registro de usuario')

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
    const validation = validateData(RegisterSchema, body)
    if (!validation.success) {
      throw createError({
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        statusMessage: 'Error de validación',
        data: { errors: validation.errors }
      })
    }

    const { email, password, name, promotional } = validation.data

    // Conectar a la base de datos
    await connectToDatabase()

    // Verificar si el email ya existe
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      throw createError({
        statusCode: HTTP_STATUS.CONFLICT,
        statusMessage: 'El email ya está registrado'
      })
    }

    // Crear usuario
    const user = await User.create({
      email,
      password,
      name,
      isEmailVerified: true,  // Marcar como verificado automáticamente
      emailPreferences: {
        qrAlerts: true,
        promotional: promotional ?? false
      }
    })

    // Enviar correo de bienvenida
    try {
      await sendWelcomeEmail(email, name || 'Usuario')
      console.log(`AUTH - Correo de bienvenida enviado a ${email}`)
    } catch (emailError) {
      console.error('Error enviando correo de bienvenida:', emailError)
      // No fallar el registro si el correo falla
    }

    // Generar tokens
    const accessToken = generateAccessToken(user)
    const userId = String(user._id)
    const refreshToken = generateRefreshToken(userId)

    console.log(`AUTH - Usuario registrado: ${user._id}`)

    setResponseStatus(event, HTTP_STATUS.CREATED)

    return createSuccessResponse({
      user: sanitizeUserForResponse(user),
      token: accessToken,
      refreshToken: refreshToken
    }, 'Usuario registrado exitosamente')
  } catch (error) {
    console.error('Error in register:', error)
    throw error
  }
})
