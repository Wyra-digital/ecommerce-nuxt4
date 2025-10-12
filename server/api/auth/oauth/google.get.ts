import { defineEventHandler, getQuery, createError, sendRedirect, getHeader } from 'h3'
import { withErrorHandling, HTTP_STATUS } from '../../../utils/response'
import { generateGoogleAuthUrl, generateOAuthState } from '../../../utils/oauth'

export default defineEventHandler(async (event) => {
  console.log('OAUTH - GET /auth/oauth/google - Iniciar autenticación con Google')

  // Verificar configuración de Google OAuth
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    throw createError({
      statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
      statusMessage: 'Google OAuth no está configurado'
    })
  }

  // Determinar URL base según el entorno
  const protocol = process.env.NODE_ENV === 'production' ? 'https' : 'http'
  const host = process.env.NODE_ENV === 'production' ? 'www.ulink.id' : 'localhost:3000'
  const redirectUri = `${protocol}://${host}/api/auth/oauth/callback`
  const state = generateOAuthState()

  console.log('OAUTH - Environment:', process.env.NODE_ENV)
  console.log('OAUTH - Redirect URI:', redirectUri)
  console.log('OAUTH - State:', state)

  // Generar URL de autorización de Google
  const authUrl = generateGoogleAuthUrl(redirectUri, state)

  console.log(`OAUTH - Redirigiendo a Google OAuth: ${authUrl}`)

  return sendRedirect(event, authUrl, 302)
})
