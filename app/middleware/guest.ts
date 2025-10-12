export default defineNuxtRouteMiddleware(async (to, _from) => {
  const authStore = useAuthStore()
  
  // Verificar si ya está autenticado
  if (authStore.isAuthenticated) {
    // Evitar redirección si ya estamos en la página de destino
    if (to.path === '/user') {
      return
    }
    return navigateTo('/user')
  }
  
  // Verificar token y usuario en cookies para SSR
  const token = useCookie('token')
  const user = useCookie('user')
  
  if (token.value && user.value) {
    // Solo verificar token en el cliente para evitar problemas de hidratación
    if (import.meta.client) {
      try {
        const isValid = await authStore.verifyToken()
        if (isValid && to.path !== '/user') {
          return navigateTo('/user')
        }
      } catch (error) {
        console.error('Error verifying token in guest middleware:', error)
      }
    } else {
      // En el servidor, asumir que el token es válido si existe
      if (to.path !== '/user') {
        return navigateTo('/user')
      }
    }
  }
})
