export default defineNuxtRouteMiddleware(async (_to, _from) => {
  const authStore = useAuthStore()
  
  // Verificar si está autenticado
  if (!authStore.isAuthenticated) {
    // Verificar si hay token en las cookies (SSR)
    const token = useCookie('token')
    const user = useCookie('user')
    
    if (!token.value || !user.value) {
      return navigateTo('/auth/login')
    }
    
    // Solo verificar token si es necesario (evitar verificaciones innecesarias)
    if (import.meta.client) {
      try {
        const isValid = await authStore.verifyToken()
        if (!isValid) {
          return navigateTo('/auth/login')
        }
      } catch (error) {
        console.error('Error verifying token:', error)
        return navigateTo('/auth/login')
      }
    }
  }
})
