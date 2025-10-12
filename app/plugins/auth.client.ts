export default defineNuxtPlugin(async () => {
  const authStore = useAuthStore()
  
  // Inicializar el store de autenticación
  authStore.initialize()
  
  // Solo verificar token si no hay datos de usuario
  if (authStore.token && !authStore.user) {
    try {
      const isValid = await authStore.verifyToken()
      if (!isValid) {
        console.log('Token inválido, limpiando store')
        authStore.clear()
      }
    } catch (error) {
      console.error('Error verificando token:', error)
      authStore.clear()
    }
  }
})
