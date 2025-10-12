// Plugin para inicializar GSAP correctamente en el cliente
export default defineNuxtPlugin(async () => {
  // Este plugin se ejecuta solo en el cliente
  // Asegura que GSAP esté disponible para las animaciones
  if (import.meta.client) {
    try {
      // Importar GSAP primero
      const gsap = await import('gsap')

      // Importar y registrar plugins de GSAP
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      const { MotionPathPlugin } = await import('gsap/MotionPathPlugin')
      const { CSSPlugin } = await import('gsap/CSSPlugin')

      // Registrar plugins
      gsap.default.registerPlugin(ScrollTrigger)
      gsap.default.registerPlugin(MotionPathPlugin)
      gsap.default.registerPlugin(CSSPlugin)

      console.log('GSAP plugins registered successfully')
    } catch (error) {
      console.error('Error registering GSAP plugins:', error)
    }
  }
})
