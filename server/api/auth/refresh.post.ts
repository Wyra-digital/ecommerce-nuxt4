import { defineEventHandler, createError } from 'h3'
import { connectToDatabase } from '../../utils/database'
import { createSuccessResponse, HTTP_STATUS } from '../../utils/response'
import { generateAccessToken, verifyRefreshToken } from '../../utils/auth'
import { RefreshTokenSchema, validateData } from '../../utils/validation'
import { User } from '../../models'

export default defineEventHandler(async (event) => {
  console.log('AUTH - POST /auth/refresh - Refresh token')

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
    const validation = validateData(RefreshTokenSchema, body)
    if (!validation.success) {
      throw createError({
        statusCode: HTTP_STATUS.UNPROCESSABLE_ENTITY,
        statusMessage: 'Error de validación',
        data: { errors: validation.errors }
      })
    }

    const { refresh_token } = validation.data

    // Conectar a la base de datos
    await connectToDatabase()

    try {
      // Verificar refresh token
      const decoded = verifyRefreshToken(refresh_token)
      
      // Buscar usuario
      const user = await User.findById(decoded.sub)
      if (!user) {
        throw createError({
          statusCode: HTTP_STATUS.UNAUTHORIZED,
          statusMessage: 'Usuario no encontrado'
        })
      }

      // Generar nuevo access token
      const accessToken = generateAccessToken(user)

      console.log(`AUTH - Token refreshed para usuario: ${user._id}`)

      return createSuccessResponse({
        token: accessToken
      }, 'Token renovado exitosamente')
    } catch (error) {
      throw createError({
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        statusMessage: 'Refresh token inválido o expirado'
      })
    }
  } catch (error) {
    console.error('Error in refresh:', error)
    throw error
  }
})
