<template>
  <div class="overflow-x-hidden py-10 min-h-screen lg:py-20 bg-background">
    <div class="container max-w-4xl">
      <!-- Header -->
      <div class="mb-12 text-center">
        <div 
          ref="headerBadgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:shield" class="w-4 h-4" />
          <span>Política de Privacidad</span>
        </div>
        <h1 
          ref="headerTitleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          Política de Privacidad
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
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">1. Introducción</h2>
            <p class="text-gray-700 leading-relaxed">
              En example.com, nos comprometemos a proteger tu privacidad y datos personales. Esta Política de Privacidad explica cómo recopilamos, utilizamos, almacenamos y protegemos tu información cuando utilizas nuestro servicio de generación de códigos QR.
            </p>
            <p class="text-gray-700 leading-relaxed mt-4">
              Al utilizar example.com, aceptas las prácticas descritas en esta política. Si no estás de acuerdo, por favor no utilices nuestro servicio.
            </p>
          </section>

          <!-- Responsable del Tratamiento -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">2. Responsable del Tratamiento</h2>
            <div class="bg-gray-50 p-4 rounded-lg">
              <p class="text-gray-700"><strong>Empresa:</strong> example.com</p>
              <p class="text-gray-700"><strong>Email:</strong> privacy@example.com</p>
              <p class="text-gray-700"><strong>Web:</strong> https://example.com</p>
            </div>
          </section>

          <!-- Datos que Recopilamos -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">3. Datos que Recopilamos</h2>
            
            <h3 class="text-xl font-medium text-foreground mb-3">3.1 Información Personal</h3>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Datos de registro:</strong> Email, nombre (opcional), contraseña</li>
              <li><strong>Datos de autenticación:</strong> Tokens JWT, sesiones de usuario</li>
              <li><strong>Datos de perfil:</strong> Avatar, preferencias de usuario</li>
            </ul>

            <h3 class="text-xl font-medium text-foreground mb-3 mt-6">3.2 Datos de Uso del Servicio</h3>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>URLs de destino:</strong> Las URLs que introduces para generar códigos QR</li>
              <li><strong>Códigos QR generados:</strong> Los códigos únicos creados para tus URLs</li>
              <li><strong>Estadísticas de visitas:</strong> Número de veces que se escanea cada código QR</li>
              <li><strong>Metadatos:</strong> Título, descripción, fecha de creación</li>
            </ul>

            <h3 class="text-xl font-medium text-foreground mb-3 mt-6">3.3 Datos Técnicos</h3>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Dirección IP:</strong> Para seguridad y análisis</li>
              <li><strong>Información del navegador:</strong> Tipo, versión, idioma</li>
              <li><strong>Cookies:</strong> Para funcionalidad y análisis (ver Política de Cookies)</li>
              <li><strong>Logs de acceso:</strong> Registros de uso del servicio</li>
            </ul>
          </section>

          <!-- Finalidad del Tratamiento -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">4. Finalidad del Tratamiento</h2>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Generación de códigos QR:</strong> Crear y gestionar tus códigos QR</li>
              <li><strong>Redirección de URLs:</strong> Redirigir usuarios a las URLs de destino</li>
              <li><strong>Autenticación:</strong> Gestionar tu cuenta y sesiones</li>
              <li><strong>Analytics:</strong> Proporcionar estadísticas de uso de tus códigos QR</li>
              <li><strong>Mejora del servicio:</strong> Analizar el uso para mejorar la funcionalidad</li>
              <li><strong>Seguridad:</strong> Proteger contra fraudes y abusos</li>
              <li><strong>Cumplimiento legal:</strong> Cumplir con obligaciones legales</li>
            </ul>
          </section>

          <!-- Base Legal -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">5. Base Legal</h2>
            <div class="bg-blue-50 p-4 rounded-lg">
              <ul class="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>Consentimiento:</strong> Para el registro y uso del servicio</li>
                <li><strong>Interés legítimo:</strong> Para analytics y mejora del servicio</li>
                <li><strong>Cumplimiento contractual:</strong> Para proporcionar el servicio</li>
                <li><strong>Obligación legal:</strong> Para cumplir con normativas aplicables</li>
              </ul>
            </div>
          </section>

          <!-- Compartir Información -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">6. Compartir Información</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              No vendemos, alquilamos ni compartimos tu información personal con terceros, excepto en los siguientes casos:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Proveedores de servicios:</strong> Para operar nuestro servicio (hosting, analytics)</li>
              <li><strong>Obligaciones legales:</strong> Cuando sea requerido por ley</li>
              <li><strong>Protección de derechos:</strong> Para proteger nuestros derechos o seguridad</li>
              <li><strong>Consentimiento explícito:</strong> Cuando hayas dado tu consentimiento</li>
            </ul>
          </section>

          <!-- Seguridad -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">7. Seguridad de los Datos</h2>
            <div class="bg-green-50 p-4 rounded-lg">
              <ul class="list-disc pl-6 text-gray-700 space-y-2">
                <li><strong>Cifrado:</strong> Datos cifrados en tránsito y en reposo</li>
                <li><strong>Autenticación segura:</strong> JWT tokens con expiración</li>
                <li><strong>Acceso restringido:</strong> Solo personal autorizado</li>
                <li><strong>Monitoreo:</strong> Sistemas de seguridad 24/7</li>
                <li><strong>Backups seguros:</strong> Copias de seguridad encriptadas</li>
              </ul>
            </div>
          </section>

          <!-- Derechos del Usuario -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">8. Tus Derechos</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Tienes los siguientes derechos sobre tus datos personales:
            </p>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Acceso:</strong> Solicitar qué datos tenemos sobre ti</li>
              <li><strong>Rectificación:</strong> Corregir datos incorrectos</li>
              <li><strong>Supresión:</strong> Eliminar tus datos personales</li>
              <li><strong>Portabilidad:</strong> Obtener una copia de tus datos</li>
              <li><strong>Oposición:</strong> Oponerte al tratamiento de tus datos</li>
              <li><strong>Limitación:</strong> Restringir el uso de tus datos</li>
            </ul>
            <p class="text-gray-700 leading-relaxed mt-4">
              Para ejercer estos derechos, contacta con nosotros en <strong>privacy@example.com</strong>
            </p>
          </section>

          <!-- Conservación de Datos -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">9. Conservación de Datos</h2>
            <ul class="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Datos de cuenta:</strong> Mientras tu cuenta esté activa</li>
              <li><strong>Códigos QR:</strong> Hasta que los elimines o tu cuenta se cierre</li>
              <li><strong>Logs de acceso:</strong> 12 meses para seguridad</li>
              <li><strong>Datos de marketing:</strong> Hasta que retires el consentimiento</li>
            </ul>
          </section>

          <!-- Cookies -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">10. Cookies</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Utilizamos cookies para mejorar tu experiencia. Para más información, consulta nuestra 
              <NuxtLink to="/legal/cookies" class="text-blue-600 hover:text-blue-800 underline">
                Política de Cookies
              </NuxtLink>.
            </p>
          </section>

          <!-- Cambios en la Política -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">11. Cambios en esta Política</h2>
            <p class="text-gray-700 leading-relaxed">
              Podemos actualizar esta Política de Privacidad ocasionalmente. Te notificaremos sobre cambios significativos por email o mediante un aviso en nuestro sitio web. La fecha de la última actualización se muestra al inicio de este documento.
            </p>
          </section>

          <!-- Contacto -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">12. Contacto</h2>
            <div class="bg-gray-50 p-6 rounded-lg">
              <p class="text-gray-700 mb-2">
                Si tienes preguntas sobre esta Política de Privacidad o sobre el tratamiento de tus datos personales, puedes contactarnos:
              </p>
              <ul class="text-gray-700 space-y-1">
                <li><strong>Email:</strong> helloexample.com</li>
                <li><strong>Web:</strong> https://example.com/legal/privacy</li>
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
  title: 'Política de Privacidad - example.com',
  meta: [
    { name: 'description', content: 'Política de privacidad de example.com. Conoce cómo protegemos y tratamos tus datos personales en nuestro servicio de generación de códigos QR.' },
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
    console.log('GSAP mounted on client in privacy page')
    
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

