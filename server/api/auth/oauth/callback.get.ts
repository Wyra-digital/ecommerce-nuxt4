import { defineEventHandler, getQuery, createError, sendRedirect, getHeader } from 'h3'
import { connectToDatabase } from '../../../utils/database'
import { withErrorHandling, HTTP_STATUS } from '../../../utils/response'
import { exchangeGoogleCode } from '../../../utils/oauth'
import { generateAccessToken, generateRefreshToken } from '../../../utils/auth'
import { User } from '../../../models'

// Helper function para obtener URLs según el entorno
function getBaseUrl() {
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http'
  const host = process.env.NODE_ENV === 'production' ? 'www.example.com' : 'localhost:3000'
  return { protocol, host, baseUrl: `${protocol}://${host}` }
}

export default defineEventHandler(async (event) => {
  console.log('OAUTH - GET /auth/oauth/callback - Callback de OAuth')

  // Obtener query parameters manualmente desde la URL
  const url = new URL(event.node.req.url || '', `https://${event.node.req.headers.host}`)
  const query = Object.fromEntries(url.searchParams)
  
  const code = query.code
  const state = query.state
  const error = query.error
  const provider = query.provider || 'google'
  
  console.log('OAUTH - Query parameters:', query)
  console.log('OAUTH - Code:', code)
  console.log('OAUTH - State:', state)
  console.log('OAUTH - Error:', error)
  console.log('OAUTH - Provider:', provider)

  // Verificar si hay error del proveedor OAuth
  if (error) {
    console.error(`OAUTH - Error del proveedor ${provider}:`, error)
    const { baseUrl: errorBaseUrl } = getBaseUrl()
    const errorUrl = `${errorBaseUrl}/auth/error?error=${encodeURIComponent(error)}&provider=${provider}`
    return sendRedirect(event, errorUrl, 302)
  }

  if (!code) {
    throw createError({
      statusCode: HTTP_STATUS.BAD_REQUEST,
      statusMessage: 'Authorization code is required'
    })
  }

  // Construir redirect URI según el entorno
  const { baseUrl: redirectBaseUrl } = getBaseUrl()
  const redirectUri = `${redirectBaseUrl}/api/auth/oauth/callback`

  let oauthUserData
  try {
    switch (provider) {
      case 'google':
        oauthUserData = await exchangeGoogleCode(code, redirectUri)
        break
      default:
        throw new Error(`Unsupported OAuth provider: ${provider}`)
    }
  } catch (error) {
    console.error(`OAUTH - Error intercambiando código de ${provider}:`, error)
    
    const { baseUrl: catchBaseUrl } = getBaseUrl()
    const errorUrl = `${catchBaseUrl}/auth/error?error=invalid_code&provider=${provider}`
    return sendRedirect(event, errorUrl, 302)
  }

  if (!oauthUserData.email) {
    const { baseUrl: emailBaseUrl } = getBaseUrl()
    const errorUrl = `${emailBaseUrl}/auth/error?error=no_email&provider=${provider}`
    return sendRedirect(event, errorUrl, 302)
  }

  // Conectar a la base de datos
  await connectToDatabase()

  // Buscar usuario existente
  let user = await User.findOne({ email: oauthUserData.email })

  if (user) {
    console.log(`OAUTH - Login exitoso con ${provider}: ${user._id}`)
  } else {
    // Crear nuevo usuario
    const fullName = oauthUserData.first_name && oauthUserData.last_name 
      ? `${oauthUserData.first_name} ${oauthUserData.last_name}`.trim()
      : `Usuario ${provider.charAt(0).toUpperCase() + provider.slice(1)}`

    user = await User.create({
      email: oauthUserData.email,
      name: fullName,
      isEmailVerified: oauthUserData.email_verified || true,
      emailPreferences: {
        qrAlerts: true,
        promotional: true  // Por defecto activado para usuarios OAuth
      }
    })

    console.log(`OAUTH - Usuario creado con ${provider}: ${user._id}`)
  }

  // Generar tokens
  const accessToken = generateAccessToken(user)
  const userId = String(user._id)
  const refreshToken = generateRefreshToken(userId)

  // Redirigir al frontend con tokens
  const { baseUrl: successBaseUrl } = getBaseUrl()
  const successUrl = new URL(`${successBaseUrl}/auth/success`)
  successUrl.searchParams.set('access_token', accessToken)
  successUrl.searchParams.set('refresh_token', refreshToken)
  successUrl.searchParams.set('provider', provider)
  
  if (state) {
    successUrl.searchParams.set('state', state)
  }

  return sendRedirect(event, successUrl.toString(), 302)
})
