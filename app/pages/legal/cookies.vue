<template>
  <div class="overflow-x-hidden py-10 min-h-screen lg:py-20 bg-background">
    <div class="container max-w-4xl">
      <!-- Header -->
      <div class="mb-12 text-center">
        <div 
          ref="headerBadgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:shield-check" class="w-4 h-4" />
          <span>{{ $t('legal.cookies.title') }}</span>
        </div>
        <h1 
          ref="headerTitleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          {{ $t('legal.cookies.title') }}
        </h1>
        <p 
          ref="headerSubtitleRef"
          class="text-xl text-muted-foreground"
        >
          {{ $t('legal.cookies.last_updated') }} {{ lastUpdated }}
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
          <span>{{ $t('legal.cookies.back_home') }}</span>
        </Button>
      </div>

      <!-- Content -->
      <div 
        ref="contentRef"
        class="prose prose-lg max-w-none"
      >
          
          <!-- Introducción -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">1. {{ $t('legal.cookies.what_are_cookies') }}</h2>
            <p class="text-gray-700 leading-relaxed">
              {{ $t('legal.cookies.what_are_cookies_desc') }}
            </p>
            <p class="text-gray-700 leading-relaxed mt-4">
              {{ $t('legal.cookies.what_are_cookies_desc2') }}
            </p>
          </section>

          <!-- Tipos de Cookies -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">2. {{ $t('legal.cookies.types_of_cookies') }}</h2>
            
            <!-- Cookies Esenciales -->
            <div class="mb-6">
              <h3 class="text-xl font-medium text-foreground mb-3">2.1 {{ $t('legal.cookies.essential_cookies') }}</h3>
              <div class="bg-red-50 border border-red-200 p-4 rounded-lg">
                <p class="text-gray-700 font-medium mb-2">🔒 <strong>{{ $t('legal.cookies.essential_cookies_desc') }}</strong></p>
                <p class="text-gray-700 mb-3">{{ $t('legal.cookies.essential_cookies_desc2') }}</p>
                <ul class="list-disc pl-6 text-gray-700 space-y-1">
                  <li><strong>{{ $t('legal.cookies.auth') }}:</strong> {{ $t('legal.cookies.auth_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.security') }}:</strong> {{ $t('legal.cookies.security_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.functionality') }}:</strong> {{ $t('legal.cookies.functionality_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.duration') }}:</strong> {{ $t('legal.cookies.duration_session') }}</li>
                </ul>
              </div>
            </div>

            <!-- Cookies Funcionales -->
            <div class="mb-6">
              <h3 class="text-xl font-medium text-foreground mb-3">2.2 {{ $t('legal.cookies.functional_cookies') }}</h3>
              <div class="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <p class="text-gray-700 font-medium mb-2">⚙️ <strong>{{ $t('legal.cookies.functional_cookies_desc') }}</strong></p>
                <p class="text-gray-700 mb-3">{{ $t('legal.cookies.functional_cookies_desc2') }}</p>
                <ul class="list-disc pl-6 text-gray-700 space-y-1">
                  <li><strong>{{ $t('legal.cookies.preferences') }}:</strong> {{ $t('legal.cookies.preferences_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.forms') }}:</strong> {{ $t('legal.cookies.forms_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.navigation') }}:</strong> {{ $t('legal.cookies.navigation_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.duration') }}:</strong> {{ $t('legal.cookies.duration_year') }}</li>
                </ul>
              </div>
            </div>

            <!-- Cookies Analíticas -->
            <div class="mb-6">
              <h3 class="text-xl font-medium text-foreground mb-3">2.3 {{ $t('legal.cookies.analytics_cookies') }}</h3>
              <div class="bg-green-50 border border-green-200 p-4 rounded-lg">
                <p class="text-gray-700 font-medium mb-2">📊 <strong>{{ $t('legal.cookies.analytics_cookies_desc') }}</strong></p>
                <p class="text-gray-700 mb-3">{{ $t('legal.cookies.analytics_cookies_desc2') }}</p>
                <ul class="list-disc pl-6 text-gray-700 space-y-1">
                  <li><strong>{{ $t('legal.cookies.google_analytics') }}:</strong> {{ $t('legal.cookies.google_analytics_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.qr_stats') }}:</strong> {{ $t('legal.cookies.qr_stats_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.performance') }}:</strong> {{ $t('legal.cookies.performance_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.duration') }}:</strong> {{ $t('legal.cookies.duration_2years') }}</li>
                </ul>
              </div>
            </div>

            <!-- Cookies de Marketing -->
            <div class="mb-6">
              <h3 class="text-xl font-medium text-foreground mb-3">2.4 {{ $t('legal.cookies.marketing_cookies') }}</h3>
              <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <p class="text-gray-700 font-medium mb-2">🎯 <strong>{{ $t('legal.cookies.marketing_cookies_desc') }}</strong></p>
                <p class="text-gray-700 mb-3">{{ $t('legal.cookies.marketing_cookies_desc2') }}</p>
                <ul class="list-disc pl-6 text-gray-700 space-y-1">
                  <li><strong>{{ $t('legal.cookies.retargeting') }}:</strong> {{ $t('legal.cookies.retargeting_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.conversions') }}:</strong> {{ $t('legal.cookies.conversions_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.personalization') }}:</strong> {{ $t('legal.cookies.personalization_desc') }}</li>
                  <li><strong>{{ $t('legal.cookies.duration') }}:</strong> {{ $t('legal.cookies.duration_year') }}</li>
                </ul>
              </div>
            </div>
          </section>

          <!-- Cookies Específicas -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">3. {{ $t('legal.cookies.specific_cookies') }}</h2>
            
            <div class="overflow-x-auto">
              <table class="w-full border-collapse border border-gray-300">
                <thead>
                  <tr class="bg-gray-50">
                    <th class="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">{{ $t('legal.cookies.cookie') }}</th>
                    <th class="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">{{ $t('legal.cookies.purpose') }}</th>
                    <th class="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">{{ $t('legal.cookies.duration') }}</th>
                    <th class="border border-gray-300 px-4 py-2 text-left font-medium text-gray-900">{{ $t('legal.cookies.type') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td class="border border-gray-300 px-4 py-2 font-mono text-sm">auth_token</td>
                    <td class="border border-gray-300 px-4 py-2">{{ $t('legal.cookies.user_auth') }}</td>
                    <td class="border border-gray-300 px-4 py-2">30 {{ $t('legal.cookies.days') }}</td>
                    <td class="border border-gray-300 px-4 py-2">{{ $t('legal.cookies.essential') }}</td>
                  </tr>
                  <tr>
                    <td class="border border-gray-300 px-4 py-2 font-mono text-sm">refresh_token</td>
                    <td class="border border-gray-300 px-4 py-2">{{ $t('legal.cookies.session_renewal') }}</td>
                    <td class="border border-gray-300 px-4 py-2">90 {{ $t('legal.cookies.days') }}</td>
                    <td class="border border-gray-300 px-4 py-2">{{ $t('legal.cookies.essential') }}</td>
                  </tr>
                  <tr>
                    <td class="border border-gray-300 px-4 py-2 font-mono text-sm">user_preferences</td>
                    <td class="border border-gray-300 px-4 py-2">{{ $t('legal.cookies.user_preferences') }}</td>
                    <td class="border border-gray-300 px-4 py-2">1 {{ $t('legal.cookies.year') }}</td>
                    <td class="border border-gray-300 px-4 py-2">{{ $t('legal.cookies.functional') }}</td>
                  </tr>
                  <tr>
                    <td class="border border-gray-300 px-4 py-2 font-mono text-sm">qr_analytics</td>
                    <td class="border border-gray-300 px-4 py-2">Estadísticas de códigos QR</td>
                    <td class="border border-gray-300 px-4 py-2">2 años</td>
                    <td class="border border-gray-300 px-4 py-2">Analítica</td>
                  </tr>
                  <tr>
                    <td class="border border-gray-300 px-4 py-2 font-mono text-sm">_ga</td>
                    <td class="border border-gray-300 px-4 py-2">Google Analytics</td>
                    <td class="border border-gray-300 px-4 py-2">2 años</td>
                    <td class="border border-gray-300 px-4 py-2">Analítica</td>
                  </tr>
                  <tr>
                    <td class="border border-gray-300 px-4 py-2 font-mono text-sm">_gid</td>
                    <td class="border border-gray-300 px-4 py-2">Google Analytics</td>
                    <td class="border border-gray-300 px-4 py-2">24 horas</td>
                    <td class="border border-gray-300 px-4 py-2">Analítica</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- Cookies de Terceros -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">4. Cookies de Terceros</h2>
            <p class="text-gray-700 leading-relaxed mb-4">
              Algunos servicios de terceros que utilizamos pueden establecer sus propias cookies:
            </p>
            
            <div class="grid md:grid-cols-2 gap-4">
              <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-gray-900 mb-2">Google Analytics</h4>
                <p class="text-sm text-gray-700 mb-2">Analiza el uso del sitio web</p>
                <p class="text-xs text-gray-600">Política: <a href="https://policies.google.com/privacy" target="_blank" class="text-blue-600 hover:underline">Google Privacy Policy</a></p>
              </div>
              
              <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-gray-900 mb-2">Google OAuth</h4>
                <p class="text-sm text-gray-700 mb-2">Autenticación con Google</p>
                <p class="text-xs text-gray-600">Política: <a href="https://policies.google.com/privacy" target="_blank" class="text-blue-600 hover:underline">Google Privacy Policy</a></p>
              </div>
            </div>
          </section>

          <!-- Gestión de Cookies -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">5. Cómo Gestionar las Cookies</h2>
            
            <h3 class="text-xl font-medium text-foreground mb-3">5.1 Configuración en example.com</h3>
            <div class="bg-blue-50 p-4 rounded-lg mb-4">
              <p class="text-gray-700 mb-3">Puedes gestionar tus preferencias de cookies en cualquier momento:</p>
              <ul class="list-disc pl-6 text-gray-700 space-y-1">
                <li>Ve a tu perfil de usuario</li>
                <li>Selecciona "Configuración de Privacidad"</li>
                <li>Activa o desactiva los tipos de cookies que desees</li>
                <li>Guarda tus preferencias</li>
              </ul>
            </div>

            <h3 class="text-xl font-medium text-foreground mb-3">5.2 Configuración del Navegador</h3>
            <p class="text-gray-700 mb-3">También puedes gestionar las cookies desde tu navegador:</p>
            
            <div class="grid md:grid-cols-2 gap-4">
              <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-foreground mb-2">Chrome</h4>
                <p class="text-sm text-gray-700">Configuración → Privacidad y seguridad → Cookies y otros datos del sitio</p>
              </div>
              
              <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-foreground mb-2">Firefox</h4>
                <p class="text-sm text-gray-700">Opciones → Privacidad y seguridad → Cookies y datos del sitio</p>
              </div>
              
              <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-foreground mb-2">Safari</h4>
                <p class="text-sm text-gray-700">Preferencias → Privacidad → Cookies y datos de sitios web</p>
              </div>
              
              <div class="bg-gray-50 p-4 rounded-lg">
                <h4 class="font-medium text-foreground mb-2">Edge</h4>
                <p class="text-sm text-gray-700">Configuración → Cookies y permisos del sitio</p>
              </div>
            </div>
          </section>

          <!-- Consentimiento -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">6. Consentimiento</h2>
            <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
              <p class="text-gray-700 mb-3">
                <strong>Cookies Esenciales:</strong> Se instalan automáticamente ya que son necesarias para el funcionamiento del sitio.
              </p>
              <p class="text-gray-700 mb-3">
                <strong>Otras Cookies:</strong> Requieren tu consentimiento explícito. Puedes aceptarlas o rechazarlas cuando aparezca el banner de cookies.
              </p>
              <p class="text-gray-700">
                <strong>Retirar Consentimiento:</strong> Puedes cambiar tus preferencias en cualquier momento desde tu perfil de usuario.
              </p>
            </div>
          </section>

          <!-- Impacto de Desactivar Cookies -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">7. Impacto de Desactivar Cookies</h2>
            
            <div class="space-y-4">
              <div class="bg-red-50 border border-red-200 p-4 rounded-lg">
                <h4 class="font-medium text-red-900 mb-2">❌ Cookies Esenciales</h4>
                <p class="text-red-700 text-sm">Si las desactivas, el sitio no funcionará correctamente. No podrás iniciar sesión ni usar las funciones básicas.</p>
              </div>
              
              <div class="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                <h4 class="font-medium text-orange-900 mb-2">⚠️ Cookies Funcionales</h4>
                <p class="text-orange-700 text-sm">Sin estas cookies, tendrás que reconfigurar tus preferencias cada vez que visites el sitio.</p>
              </div>
              
              <div class="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <h4 class="font-medium text-blue-900 mb-2">ℹ️ Cookies Analíticas</h4>
                <p class="text-blue-700 text-sm">Sin estas cookies, no podremos mejorar el servicio basándonos en datos de uso.</p>
              </div>
              
              <div class="bg-gray-50 border border-gray-200 p-4 rounded-lg">
                <h4 class="font-medium text-foreground mb-2">📊 Cookies de Marketing</h4>
                <p class="text-gray-700 text-sm">Sin estas cookies, verás publicidad menos relevante y no podremos medir la efectividad de nuestras campañas.</p>
              </div>
            </div>
          </section>

          <!-- Actualizaciones -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">8. Actualizaciones de esta Política</h2>
            <p class="text-gray-700 leading-relaxed">
              Podemos actualizar esta Política de Cookies ocasionalmente para reflejar cambios en nuestras prácticas o por razones legales. Te notificaremos sobre cambios significativos mediante un aviso en nuestro sitio web.
            </p>
          </section>

          <!-- Contacto -->
          <section class="mb-8">
            <h2 class="text-2xl font-semibold text-gray-900 mb-4 border-b border-border pb-2">9. Contacto</h2>
            <div class="bg-gray-50 p-6 rounded-lg">
              <p class="text-gray-700 mb-2">
                Si tienes preguntas sobre nuestra Política de Cookies, puedes contactarnos:
              </p>
              <ul class="text-gray-700 space-y-1">
                <li><strong>Email:</strong> helloexample.com</li>
                <li><strong>Web:</strong> https://example.com/legal/cookies</li>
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
  title: 'Política de Cookies - example.com',
  meta: [
    { name: 'description', content: 'Política de cookies de example.com. Conoce qué cookies utilizamos y cómo gestionar tus preferencias de privacidad en nuestro servicio de códigos QR.' },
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
    console.log('GSAP mounted on client in cookies page')
    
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

