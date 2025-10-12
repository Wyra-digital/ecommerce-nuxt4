import { defineStore } from 'pinia'

interface ApiError {
  data?: {
    message?: string
  }
  message?: string
}

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  email: string
  password: string
  name?: string
  promotional?: boolean
}

export interface AuthUser {
  id: string
  email: string
  name?: string
  avatar?: string
  isEmailVerified: boolean
}

export interface AuthState {
  user: AuthUser | null
  token: string | null
  refreshToken: string | null
  isLoading: boolean
  error: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: null,
    refreshToken: null,
    isLoading: false,
    error: null
  }),

  getters: {
    isAuthenticated: (state) => !!state.user && !!state.token,
    isEmailVerified: (state) => state.user?.isEmailVerified ?? false,
    userEmail: (state) => state.user?.email ?? '',
    userName: (state) => state.user?.name ?? '',
  },

  actions: {
    // Inicializar store desde localStorage y cookies
    initialize() {
      if (import.meta.client) {
        try {
          // Intentar obtener datos del localStorage primero
          const token = localStorage.getItem('auth_token')
          const refreshToken = localStorage.getItem('auth_refresh_token')
          const user = localStorage.getItem('auth_user')
          
          if (token && user) {
            this.token = token
            this.refreshToken = refreshToken
            this.user = JSON.parse(user)
            console.log('Auth store initialized from localStorage:', { hasToken: !!token, hasUser: !!user })
          } else {
            // Si no hay datos en localStorage, verificar cookies
            const cookieToken = useCookie('token')
            const cookieUser = useCookie('user')
            if (cookieToken.value && cookieUser.value) {
              this.token = cookieToken.value
              this.user = JSON.parse(cookieUser.value)
              console.log('Auth store initialized from cookies:', { hasToken: !!cookieToken.value, hasUser: !!cookieUser.value })
            }
          }
        } catch (error) {
          console.error('Error initializing auth store:', error)
          this.clear()
        }
      }
    },

    // Guardar datos en localStorage y cookies
    persist() {
      if (import.meta.client) {
        try {
          if (this.token) {
            localStorage.setItem('auth_token', this.token)
            // También guardar en cookies para SSR
            const tokenCookie = useCookie('token', {
              maxAge: 60 * 60 * 24 * 7, // 7 días
              httpOnly: false,
              secure: true,
              sameSite: 'lax'
            })
            tokenCookie.value = this.token
          }
          if (this.refreshToken) {
            localStorage.setItem('auth_refresh_token', this.refreshToken)
            const refreshTokenCookie = useCookie('refresh_token', {
              maxAge: 60 * 60 * 24 * 30, // 30 días
              httpOnly: false,
              secure: true,
              sameSite: 'lax'
            })
            refreshTokenCookie.value = this.refreshToken
          }
          if (this.user) {
            localStorage.setItem('auth_user', JSON.stringify(this.user))
            const userCookie = useCookie('user', {
              maxAge: 60 * 60 * 24 * 7, // 7 días
              httpOnly: false,
              secure: true,
              sameSite: 'lax'
            })
            userCookie.value = JSON.stringify(this.user)
          }
          console.log('Auth data persisted to localStorage and cookies')
        } catch (error) {
          console.error('Error persisting auth data:', error)
        }
      }
    },

    // Limpiar datos del localStorage y cookies
    clear() {
      if (import.meta.client) {
        localStorage.removeItem('auth_token')
        localStorage.removeItem('auth_refresh_token')
        localStorage.removeItem('auth_user')
      }
      
      // Limpiar cookies
      const tokenCookie = useCookie('token')
      const refreshTokenCookie = useCookie('refresh_token')
      const userCookie = useCookie('user')
      
      tokenCookie.value = null
      refreshTokenCookie.value = null
      userCookie.value = null
      
      this.user = null
      this.token = null
      this.refreshToken = null
      this.error = null
    },

    // Login
    async login(credentials: LoginCredentials) {
      this.isLoading = true
      this.error = null

      try {
        const { data } = await $fetch<{ data: { user: AuthUser; token: string; refreshToken: string } }>('/api/auth/login', {
          method: 'POST',
          body: credentials
        })

        console.log('Login response received:', { user: data.user, hasToken: !!data.token })
        
        this.user = data.user
        this.token = data.token
        this.refreshToken = data.refreshToken
        this.persist()

        console.log('Auth state after login:', { 
          isAuthenticated: this.isAuthenticated, 
          hasUser: !!this.user, 
          hasToken: !!this.token 
        })

        return { success: true, user: data.user }
      } catch (error: unknown) {
        console.error('Login error:', error)
        this.error = (error as ApiError)?.data?.message || $t('errors.authentication_failed')
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Register
    async register(userData: RegisterData) {
      this.isLoading = true
      this.error = null

      try {
        const { data } = await $fetch<{ data: { user: AuthUser; token: string; refreshToken: string } }>('/api/auth/register', {
          method: 'POST',
          body: userData
        })

        this.user = data.user
        this.token = data.token
        this.refreshToken = data.refreshToken
        this.persist()

        return { success: true, user: data.user }
      } catch (error: unknown) {
        this.error = (error as ApiError)?.data?.message || $t('errors.create_failed')
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Logout
    async logout() {
      this.isLoading = true

      try {
        if (this.token) {
          await $fetch('/api/auth/logout', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${this.token}`
            }
          })
        }
      } catch (error) {
        console.error($t('errors.logout_error'), error)
      } finally {
        this.clear()
        this.isLoading = false
        await navigateTo('/auth/login')
      }
    },

    // Forgot Password
    async forgotPassword(email: string) {
      this.isLoading = true
      this.error = null

      try {
        await $fetch('/api/auth/password/forgot', {
          method: 'POST',
          body: { email }
        })

        return { success: true }
      } catch (error: unknown) {
        this.error = (error as ApiError)?.data?.message || $t('errors.email_send_failed')
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Reset Password
    async resetPassword(token: string, password: string) {
      this.isLoading = true
      this.error = null

      try {
        await $fetch('/api/auth/password/reset', {
          method: 'POST',
          body: { token, password }
        })

        return { success: true }
      } catch (error: unknown) {
        this.error = (error as ApiError)?.data?.message || $t('errors.password_reset_failed')
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Refresh Token
    async refreshAccessToken() {
      if (!this.refreshToken) {
        this.logout()
        return false
      }

      try {
        const { data } = await $fetch<{ data: { token: string } }>('/api/auth/refresh', {
          method: 'POST',
          body: { refresh_token: this.refreshToken }
        })

        this.token = data.token
        this.persist()
        return true
      } catch (error) {
        console.error($t('errors.token_refresh_failed'), error)
        this.logout()
        return false
      }
    },

    // Get Profile
    async getProfile() {
      if (!this.token) return null

      try {
        const { data } = await $fetch<{ data: { user: AuthUser } }>('/api/auth/profile', {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        })

        this.user = data.user
        this.persist()
        return data.user
      } catch (error) {
        console.error($t('errors.profile_fetch_failed'), error)
        this.logout()
        return null
      }
    },

    // Update Profile
    async updateProfile(profileData: Partial<AuthUser>) {
      if (!this.token) return { success: false, error: $t('errors.not_authenticated') }

      this.isLoading = true
      this.error = null

      try {
        const { data } = await $fetch<{ data: { user: AuthUser } }>('/api/auth/profile', {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${this.token}`
          },
          body: profileData
        })

        this.user = data.user
        this.persist()
        return { success: true, user: data.user }
      } catch (error: unknown) {
        this.error = (error as ApiError)?.data?.message || $t('errors.profile_update_failed')
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Update Avatar (solo actualiza el avatar en el store)
    updateAvatar(avatarUrl: string) {
      if (this.user) {
        this.user.avatar = avatarUrl
        this.persist()
        console.log($t('auth.avatar_updated'), avatarUrl)
      }
    },

    // Verificar si el token es válido
    async verifyToken() {
      if (!this.token) return false

      try {
        await $fetch('/api/auth/profile', {
          headers: {
            Authorization: `Bearer ${this.token}`
          }
        })
        return true
      } catch {
        // Intentar renovar token
        return await this.refreshAccessToken()
      }
    },

    // Login con Google
    async loginWithGoogle() {
      this.isLoading = true
      this.error = null

      try {
        // Crear ventana popup para autenticación con Google
        const popup = window.open(
          '/api/auth/oauth/google',
          'googleAuth',
          'width=500,height=600,scrollbars=yes,resizable=yes'
        )

        // Esperar a que se complete la autenticación
        return new Promise((resolve, reject) => {
          const checkClosed = setInterval(() => {
            if (popup?.closed) {
              clearInterval(checkClosed)
              reject(new Error($t('auth.google_auth_cancelled')))
            }
          }, 1000)

          // Escuchar mensajes del popup
          const messageHandler = (event: MessageEvent) => {
            if (event.origin !== window.location.origin) return

            if (event.data.type === 'GOOGLE_AUTH_SUCCESS') {
              clearInterval(checkClosed)
              window.removeEventListener('message', messageHandler)
              popup?.close()

              // Procesar datos del usuario
              const { user, token, refreshToken } = event.data.data
              this.user = user
              this.token = token
              this.refreshToken = refreshToken
              this.persist()

              resolve({ success: true, user })
            } else if (event.data.type === 'GOOGLE_AUTH_ERROR') {
              clearInterval(checkClosed)
              window.removeEventListener('message', messageHandler)
              popup?.close()
              reject(new Error(event.data.error || $t('auth.google_auth_error')))
            }
          }

          window.addEventListener('message', messageHandler)
        })
      } catch (error: unknown) {
        this.error = (error as ApiError)?.message || $t('auth.google_login_error')
        return { success: false, error: this.error }
      } finally {
        this.isLoading = false
      }
    },

    // Registro con Google
    async registerWithGoogle() {
      // El registro con Google es lo mismo que login con Google
      // Si el usuario no existe, se crea automáticamente
      return await this.loginWithGoogle()
    }
  }
})