export default defineNuxtRouteMiddleware(async (to) => {
  // Solo aplicar este middleware a rutas que coincidan con el patrón [code]
  if (!to.params.code || typeof to.params.code !== 'string') {
    return
  }

  const qrCode = to.params.code as string
  
  try {
    // Intentar hacer la redirección del lado del servidor
    const response = await $fetch(`/api/redirect/${qrCode}`, {
      method: 'GET',
      redirect: 'manual'
    })
    
    // Si llegamos aquí, algo salió mal - la página manejará el error
    return
    
  } catch (err: any) {
    // Si hay un error, permitir que la página maneje el error
    // No hacer nada aquí, dejar que la página [code].vue maneje el error
    return
  }
})
