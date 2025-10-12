import { OAuth2Client } from 'google-auth-library'

// Configuración OAuth
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || ''
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || ''

// Interfaces para OAuth
export interface GoogleUserInfo {
  id: string
  email: string
  name: string
  given_name: string
  family_name: string
  picture?: string
  verified_email: boolean
}

export interface OAuthUserData {
  provider: 'google'
  provider_id: string
  email: string
  first_name: string
  last_name: string
  email_verified: boolean
  avatar_url?: string
}

/**
 * Cliente OAuth2 de Google
 */
const googleClient = new OAuth2Client(
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET
)

/**
 * Verifica un token de Google y obtiene información del usuario
 */
export async function verifyGoogleToken(idToken: string): Promise<OAuthUserData> {
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: GOOGLE_CLIENT_ID
    })

    const payload = ticket.getPayload()
    if (!payload) {
      throw new Error('Invalid Google token payload')
    }

    const userData: OAuthUserData = {
      provider: 'google',
      provider_id: payload.sub,
      email: payload.email || '',
      first_name: payload.given_name || '',
      last_name: payload.family_name || '',
      email_verified: payload.email_verified || false,
      avatar_url: payload.picture
    }

    return userData
  } catch (error) {
    console.error('Error verifying Google token:', error)
    throw new Error('Invalid Google token')
  }
}


/**
 * Genera URL de autorización de Google
 */
export function generateGoogleAuthUrl(redirectUri: string, state?: string): string {
  const scopes = [
    'openid',
    'email',
    'profile'
  ]

  const authUrl = googleClient.generateAuthUrl({
    access_type: 'offline',
    scope: scopes,
    redirect_uri: redirectUri,
    state: state || '',
    prompt: 'consent'
  })

  return authUrl
}

/**
 * Intercambia código de autorización de Google por tokens
 */
export async function exchangeGoogleCode(code: string, redirectUri: string): Promise<OAuthUserData> {
  try {
    const { tokens } = await googleClient.getToken({
      code,
      redirect_uri: redirectUri
    })

    if (!tokens.id_token) {
      throw new Error('No ID token received from Google')
    }

    return await verifyGoogleToken(tokens.id_token)
  } catch (error) {
    console.error('Error exchanging Google code:', error)
    throw new Error('Failed to exchange Google authorization code')
  }
}

/**
 * Valida configuración OAuth
 */
export function validateOAuthConfig(): { google: boolean } {
  const googleConfigured = !!(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET)

  return {
    google: googleConfigured
  }
}

/**
 * Obtiene información del proveedor OAuth
 */
export function getOAuthProviderInfo(provider: 'google') {
  const config = validateOAuthConfig()
  
  const providers = {
    google: {
      name: 'Google',
      enabled: config.google,
      scopes: ['openid', 'email', 'profile'],
      authUrl: 'https://accounts.google.com/o/oauth2/v2/auth'
    }
  }

  return providers[provider]
}

/**
 * Genera estado único para OAuth (prevenir CSRF)
 */
export function generateOAuthState(): string {
  return Math.random().toString(36).substr(2, 15) + Date.now().toString(36)
}

/**
 * Valida estado OAuth
 */
export function validateOAuthState(receivedState: string, expectedState: string): boolean {
  return receivedState === expectedState
}

/**
 * Extrae información del usuario desde diferentes proveedores OAuth
 */
export function normalizeOAuthUserData(provider: 'google', userData: any): OAuthUserData {
  switch (provider) {
    case 'google':
      return {
        provider: 'google',
        provider_id: userData.sub || userData.id,
        email: userData.email || '',
        first_name: userData.given_name || userData.name?.split(' ')[0] || '',
        last_name: userData.family_name || userData.name?.split(' ').slice(1).join(' ') || '',
        email_verified: userData.email_verified || false,
        avatar_url: userData.picture
      }
    
    default:
      throw new Error(`Unsupported OAuth provider: ${provider}`)
  }
}
