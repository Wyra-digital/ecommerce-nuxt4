/**
 * Composable para manejo consistente de tokens de autenticación
 * Unifica la forma de obtener tokens desde localStorage y cookies
 */
export const useAuthToken = () => {
  /**
   * Obtiene el token de acceso desde localStorage o cookies
   * Prioriza localStorage en el cliente, luego cookies
   */
  const getAccessToken = (): string | null => {
    if (!import.meta.client) {
      // En el servidor, solo usar cookies
      const token = useCookie('token')
      return token.value || null
    }

    // En el cliente, intentar localStorage primero
    try {
      const token = localStorage.getItem('auth_token')
      if (token) return token
    } catch (error) {
      console.warn('Error accediendo a localStorage:', error)
    }

    // Fallback a cookies
    const tokenCookie = useCookie('token')
    return tokenCookie.value || null
  }

  /**
   * Obtiene el refresh token desde localStorage o cookies
   */
  const getRefreshToken = (): string | null => {
    if (!import.meta.client) {
      const refreshToken = useCookie('refresh_token')
      return refreshToken.value || null
    }

    try {
      const refreshToken = localStorage.getItem('auth_refresh_token')
      if (refreshToken) return refreshToken
    } catch (error) {
      console.warn('Error accediendo a localStorage:', error)
    }

    const refreshTokenCookie = useCookie('refresh_token')
    return refreshTokenCookie.value || null
  }

  /**
   * Guarda el token de acceso en localStorage y cookies
   */
  const setAccessToken = (token: string) => {
    if (import.meta.client) {
      try {
        localStorage.setItem('auth_token', token)
      } catch (error) {
        console.warn('Error guardando en localStorage:', error)
      }
    }

    const tokenCookie = useCookie('token', {
      maxAge: 60 * 60 * 24 * 7, // 7 días
      secure: true,
      sameSite: 'lax'
    })
    tokenCookie.value = token
  }

  /**
   * Guarda el refresh token en localStorage y cookies
   */
  const setRefreshToken = (refreshToken: string) => {
    if (import.meta.client) {
      try {
        localStorage.setItem('auth_refresh_token', refreshToken)
      } catch (error) {
        console.warn('Error guardando en localStorage:', error)
      }
    }

    const refreshTokenCookie = useCookie('refresh_token', {
      maxAge: 60 * 60 * 24 * 30, // 30 días
      secure: true,
      sameSite: 'lax'
    })
    refreshTokenCookie.value = refreshToken
  }

  /**
   * Elimina los tokens de localStorage y cookies
   */
  const clearTokens = () => {
    if (import.meta.client) {
      try {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_refresh_token')
      } catch (error) {
        console.warn('Error limpiando localStorage:', error)
      }
    }

    const tokenCookie = useCookie('token')
    const refreshTokenCookie = useCookie('refresh_token')
    
    tokenCookie.value = null
    refreshTokenCookie.value = null
  }

  /**
   * Obtiene los headers de autorización listos para usar en $fetch
   */
  const getAuthHeaders = (): Record<string, string> => {
    const token = getAccessToken()
    return token ? { 'Authorization': `Bearer ${token}` } : {}
  }

  return {
    getAccessToken,
    getRefreshToken,
    setAccessToken,
    setRefreshToken,
    clearTokens,
    getAuthHeaders
  }
}

