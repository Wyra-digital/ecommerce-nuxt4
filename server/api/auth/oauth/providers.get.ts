import { defineEventHandler } from 'h3'
import { createSuccessResponse, withErrorHandling } from '../../../utils/response'
import { validateOAuthConfig, getOAuthProviderInfo } from '../../../utils/oauth'

export default defineEventHandler(async (_event) => {
  console.log('OAUTH - GET /auth/oauth/providers - Obtener proveedores OAuth disponibles')

  try {
    // Validar configuración OAuth
    const config = validateOAuthConfig()

    // Obtener información de proveedores
    const providers = {
      google: {
        ...getOAuthProviderInfo('google'),
        configured: config.google,
        endpoints: {
          redirect: '/api/auth/oauth/google',
          token: '/api/auth/oauth/google',
          callback: '/api/auth/oauth/callback'
        }
      }
    }

    // Filtrar solo proveedores habilitados para respuesta pública
    const availableProviders = Object.entries(providers)
      .filter(([, provider]) => provider.enabled && provider.configured)
      .reduce((acc, [key, provider]) => {
        acc[key] = {
          name: provider.name,
          enabled: provider.enabled,
          endpoints: provider.endpoints
        }
        return acc
      }, {} as Record<string, any>)

    return createSuccessResponse({
      providers: availableProviders,
      total: Object.keys(availableProviders).length
    }, 'OAuth providers retrieved successfully')
  } catch (error) {
    console.error('Error in OAuth providers:', error)
    throw error
  }
})
