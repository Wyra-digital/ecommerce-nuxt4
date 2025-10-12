import { defineEventHandler, readBody, createError } from 'h3'
import { connectToDatabase } from '../../../utils/database'
import { createSuccessResponse, withErrorHandling, HTTP_STATUS } from '../../../utils/response'
import { generateAccessToken, generateRefreshToken, sanitizeUserForResponse } from '../../../utils/auth'
import { verifyGoogleToken } from '../../../utils/oauth'
import { GoogleOAuthSchema, validateData } from '../../../utils/validation'
import { User } from '../../../models'

export default defineEventHandler(async (event) => {
  console.log('OAUTH - POST /auth/oauth/google - Autenticación con Google')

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
    const validation = validateData(GoogleOAuthSchema, body)
    if (!validation.success) {
      throw createError({
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        statusMessage: 'Error de validación',
        data: { errors: validation.errors }
      })
    }

    const { id_token } = validation.data

    // Verificar configuración de Google OAuth
    if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
      throw createError({
        statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
        statusMessage: 'Google OAuth no está configurado'
      })
    }

    // Verificar token de Google
    let googleUserData
    try {
      googleUserData = await verifyGoogleToken(id_token)
    } catch (error) {
      throw createError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        statusMessage: 'Token de Google inválido'
      })
    }

    if (!googleUserData.email) {
      throw createError({
        statusCode: HTTP_STATUS.BAD_REQUEST,
        statusMessage: 'Email es requerido para el registro'
      })
    }

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar usuario existente por email
    let user = await User.findOne({ email: googleUserData.email })

    if (user) {
      console.log(`OAUTH - Login exitoso con Google: ${user._id}`)
    } else {
      // Crear nuevo usuario
      user = await User.create({
        email: googleUserData.email,
        name: googleUserData.name || 'Usuario Google',
        isEmailVerified: googleUserData.email_verified || true,
        emailPreferences: {
          qrAlerts: true,
          promotional: true  // Por defecto activado para usuarios de Google
        }
      })

      console.log(`OAUTH - Usuario creado con Google: ${user._id}`)
    }

    // Generar tokens
    const accessToken = generateAccessToken(user)
    const userId = String(user._id)
    const refreshToken = generateRefreshToken(userId)

    return createSuccessResponse({
      user: sanitizeUserForResponse(user),
      token: accessToken,
      refreshToken: refreshToken,
      oauth_provider: 'google'
    }, 'Google OAuth login successful')
  } catch (error) {
    console.error('Error in Google OAuth:', error)
    throw error
  }
})
