import { defineEventHandler, createError } from 'h3'
import { connectToDatabase } from '../../utils/database'
import { createSuccessResponse, HTTP_STATUS } from '../../utils/response'
import { generateAccessToken, generateRefreshToken, sanitizeUserForResponse } from '../../utils/auth'
import { LoginSchema, validateData } from '../../utils/validation'
import { User } from '../../models'

export default defineEventHandler(async (event) => {
  console.log('AUTH - POST /auth/login - Login de usuario')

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
    const validation = validateData(LoginSchema, body)
    if (!validation.success) {
      throw createError({
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        statusMessage: 'Error de validación',
        data: { errors: validation.errors }
      })
    }

    const { email, password } = validation.data

    // Conectar a la base de datos
    await connectToDatabase()

    // Buscar usuario por email
    const user = await User.findOne({ email })
    if (!user) {
      throw createError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        statusMessage: 'Credenciales inválidas'
      })
    }

    // Verificar contraseña
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      throw createError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        statusMessage: 'Credenciales inválidas'
      })
    }

    // Verificar si el email está verificado
    // TODO: Implementar verificación de email en el futuro
    // if (!user.isEmailVerified) {
    //   return createSuccessResponse({
    //     user: sanitizeUserForResponse(user),
    //     next_step: 'email_verification_required'
    //   }, 'Verificación de email requerida')
    // }

    // Generar tokens
    const accessToken = generateAccessToken(user)
    const refreshToken = generateRefreshToken(user._id.toString())

    console.log(`AUTH - Login exitoso: ${user._id}`)

    return createSuccessResponse({
      user: sanitizeUserForResponse(user),
      token: accessToken,
      refreshToken: refreshToken
    }, 'Login exitoso')
  } catch (error) {
    console.error('Error in login:', error)
    throw error
  }
})
