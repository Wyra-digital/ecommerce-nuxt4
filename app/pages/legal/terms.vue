<template>
  <div class="overflow-x-hidden py-10 min-h-screen lg:py-20 bg-background">
    <div class="container max-w-4xl">
      <!-- Header -->
      <div class="mb-12 text-center">
        <div 
          ref="headerBadgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:file-text" class="w-4 h-4" />
          <span>Términos y Condiciones</span>
        </div>
        <h1 
          ref="headerTitleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          Términos y Condiciones
        </h1>
        <p 
          ref="headerSubtitleRef"
          class="text-xl text-muted-foreground"
        >
          Última actualización: {{ lastUpdated }}
        </p>
      </div>

      <!-- Controles de navegación -->
      <div 
        ref="controlsRef"
        class="mb-8 flex items-center justify-between"
      >
        <Button
          variant="ghost"
          class="flex items-center space-x-2"
          @click="goBack"
        >
          <Icon name="lucide:arrow-left" class="w-4 h-4" />
          <span>Volver a example.com</span>
        </Button>
      </div>

      <!-- Content -->
      <div 
        ref="contentRef"
        class="prose prose-lg max-w-none"
      >
          
          <!-- Introducción -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">1. Aceptación de los Términos</h2>
            <p class="text-gray-700 leading-relaxed">
              Al acceder y utilizar example.com, aceptas estar sujeto a estos Términos y Condiciones de Uso. Si no estás de acuerdo con alguna parte de estos términos, no debes utilizar nuestro servicio.
            </p>
          </section>

          <!-- Descripción del Servicio -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">2. Descripción del Servicio</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              example.com es un servicio que permite a los usuarios:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Generar códigos QR para URLs</li>
              <li>Redirigir usuarios a URLs de destino</li>
              <li>Gestionar y analizar códigos QR creados</li>
              <li>Acceder a estadísticas de uso</li>
            </ul>
          </section>

          <!-- Uso Aceptable -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">3. Uso Aceptable</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Al utilizar example.com, te comprometes a:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>No utilizar el servicio para actividades ilegales o maliciosas</li>
              <li>No crear códigos QR que redirijan a contenido ilegal, spam o malware</li>
              <li>No intentar acceder a cuentas de otros usuarios</li>
              <li>No utilizar el servicio para enviar spam o contenido no solicitado</li>
              <li>Respetar los derechos de propiedad intelectual de terceros</li>
            </ul>
          </section>

          <!-- Prohibiciones -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">4. Uso Prohibido</h2>
            <div class="bg-red-50 border border-red-200 p-4 rounded-lg">
              <p class="text-red-800 font-medium mb-2">Está estrictamente prohibido:</p>
              <ul class="list-disc pl-6 text-red-700 space-y-1">
                <li>Crear códigos QR para contenido ilegal, pornográfico o violento</li>
                <li>Utilizar el servicio para phishing o estafas</li>
                <li>Intentar hackear o dañar nuestros sistemas</li>
                <li>Violar cualquier ley o regulación aplicable</li>
                <li>Interferir con el funcionamiento del servicio</li>
              </ul>
            </div>
          </section>

          <!-- Cuentas de Usuario -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">5. Cuentas de Usuario</h2>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Registro:</strong> Debes proporcionar información veraz y actualizada</li>
              <li><strong>Seguridad:</strong> Eres responsable de mantener la confidencialidad de tu cuenta</li>
              <li><strong>Actividad:</strong> Eres responsable de toda la actividad en tu cuenta</li>
              <li><strong>Terminación:</strong> Podemos suspender o terminar tu cuenta por violaciones</li>
            </ul>
          </section>

          <!-- Propiedad Intelectual -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">6. Propiedad Intelectual</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              El servicio example.com y su contenido están protegidos por derechos de autor y otras leyes de propiedad intelectual. Conservamos todos los derechos sobre nuestro servicio.
            </p>
            <p class="text-gray-700 leading-relaxed">
              Los códigos QR que generes son tuyos, pero nos reservamos el derecho de moderar su contenido según estos términos.
            </p>
          </section>

          <!-- Limitación de Responsabilidad -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">7. Limitación de Responsabilidad</h2>
            <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <p class="text-yellow-800 font-medium mb-2">Disclaimer:</p>
              <ul class="list-disc pl-6 text-yellow-700 space-y-1">
                <li>El servicio se proporciona "tal como está"</li>
                <li>No garantizamos disponibilidad continua del servicio</li>
                <li>No somos responsables por daños indirectos o consecuenciales</li>
                <li>Nuestra responsabilidad se limita al costo del servicio</li>
              </ul>
            </div>
          </section>

          <!-- Modificaciones -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">8. Modificaciones del Servicio</h2>
            <p class="text-gray-700 leading-relaxed">
              Nos reservamos el derecho de modificar, suspender o discontinuar el servicio en cualquier momento. Te notificaremos sobre cambios significativos cuando sea posible.
            </p>
          </section>

          <!-- Terminación -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">9. Terminación</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Podemos terminar o suspender tu acceso al servicio inmediatamente, sin previo aviso, por cualquier motivo, incluyendo:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li>Violación de estos términos</li>
              <li>Uso fraudulento o malicioso del servicio</li>
              <li>Actividad que pueda dañar a otros usuarios</li>
              <li>Incumplimiento de las leyes aplicables</li>
            </ul>
          </section>

          <!-- Ley Aplicable -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">10. Ley Aplicable</h2>
            <p class="text-gray-700 leading-relaxed">
              Estos términos se rigen por las leyes de España. Cualquier disputa será resuelta en los tribunales competentes de España.
            </p>
          </section>

          <!-- Contacto -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">11. Contacto</h2>
            <div class="bg-gray-50 p-6 rounded-lg">
              <p class="text-gray-700 mb-2">
                Si tienes preguntas sobre estos Términos y Condiciones, puedes contactarnos:
              </p>
              <ul class="text-gray-700 space-y-1">
                <li><strong>Email:</strong> helloexample.com</li>
                <li><strong>Web:</strong> https://example.com/legal/terms</li>
                <li><strong>Respuesta:</strong> Te responderemos en un plazo máximo de 30 días</li>
              </ul>
            </div>
          </section>

      </div>
    </div>
  </div>
</template>

<script setup>
import { gsap } from 'gsap'

// Meta tags para SEO
useHead({
  title: 'Términos y Condiciones - example.com',
  meta: [
    { name: 'description', content: 'Términos y condiciones de uso de example.com. Conoce las reglas y condiciones para utilizar nuestro servicio de generación de códigos QR.' },
    { name: 'robots', content: 'index, follow' }
  ]
})

// Fecha de última actualización
const lastUpdated = '10 de enero de 2025'

// Referencias para animaciones
const headerBadgeRef = ref()
const headerTitleRef = ref()
const headerSubtitleRef = ref()
const controlsRef = ref()
const contentRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  if (import.meta.client) {
    console.log('GSAP mounted on client in terms page')
    
    // Animar badge
    if (headerBadgeRef.value) {
      gsap.fromTo(headerBadgeRef.value,
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 0.2 }
      )
    }
    
    // Animar título
    if (headerTitleRef.value) {
      gsap.fromTo(headerTitleRef.value,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4 }
      )
    }
    
    // Animar subtítulo
    if (headerSubtitleRef.value) {
      gsap.fromTo(headerSubtitleRef.value,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.6 }
      )
    }
    
    // Animar controles
    if (controlsRef.value) {
      gsap.fromTo(controlsRef.value,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.8 }
      )
    }
    
    // Animar contenido
    if (contentRef.value) {
      gsap.fromTo(contentRef.value,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, delay: 1.0 }
      )
    }
  }
})

// Volver atrás
const goBack = () => {
  navigateTo('/')
}
</script>

