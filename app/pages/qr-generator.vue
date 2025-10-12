<template>
  <div class="overflow-x-hidden py-10 min-h-screen lg:py-20 bg-background">
    <div class="container max-w-4xl">
      <!-- Header -->
      <div class="mb-12 text-center">
        <div 
          ref="headerBadgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:settings" class="w-4 h-4" />
          <span v-if="!qrData">{{ $t('qr.badge_config') }}</span>
          <span v-else-if="isNewQR">{{ $t('qr.badge_new') }}</span>
          <span v-else>{{ $t('qr.badge_existing') }}</span>
        </div>
        <h1 
          ref="headerTitleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          <span v-if="!qrData">{{ $t('qr.title_config') }}</span>
          <span v-else-if="isNewQR">{{ $t('qr.title_new') }}</span>
          <span v-else>{{ $t('qr.title_existing') }}</span>
        </h1>
        <p 
          ref="headerSubtitleRef"
          class="text-xl text-muted-foreground"
        >
          <span v-if="!qrData">{{ $t('qr.subtitle_config') }}</span>
          <span v-else-if="isNewQR">{{ $t('qr.subtitle_new') }}</span>
          <span v-else>{{ $t('qr.subtitle_existing') }}</span>
        </p>
      </div>

      <!-- Formulario de configuración (Paso 2) -->
      <div v-if="!qrData" class="max-w-2xl mx-auto">
        <Card ref="configFormRef">
          <CardHeader>
            <CardTitle>{{ $t('qr.config_title') }}</CardTitle>
            <p class="text-sm text-muted-foreground">
              {{ $t('qr.config_subtitle') }}
            </p>
          </CardHeader>
          <CardContent class="space-y-4">
            <div>
              <label for="title" class="block text-sm font-medium text-foreground mb-2">
                {{ $t('qr.title_label') }} <span class="text-muted-foreground">(opcional)</span>
              </label>
              <Input
                id="title"
                v-model="formData.title"
                :placeholder="$t('qr.title_placeholder')"
                class="w-full"
              />
            </div>

            <div>
              <label for="description" class="block text-sm font-medium text-foreground mb-2">
                {{ $t('qr.description_label') }} <span class="text-muted-foreground">(opcional)</span>
              </label>
              <textarea
                id="description"
                v-model="formData.description"
                :placeholder="$t('qr.description_placeholder')"
                rows="3"
                class="flex w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <div>
              <label for="expirationDate" class="block text-sm font-medium text-foreground mb-2">
                {{ $t('qr.expiration_label') }} <span class="text-muted-foreground">(opcional)</span>
              </label>
              <Input
                id="expirationDate"
                v-model="formData.expirationDate"
                type="date"
                :min="new Date().toISOString().split('T')[0]"
                class="w-full"
              />
              <p class="mt-1 text-xs text-muted-foreground">
                {{ $t('qr.expiration_help') }}
              </p>
            </div>

            <Button
              :disabled="isLoading"
              class="w-full"
              @click="generateQRCode"
            >
              <div v-if="isLoading" class="flex items-center space-x-2">
                <div class="w-4 h-4 rounded-full border-2 border-white animate-spin border-t-transparent" />
                <span>{{ $t('qr.generating') }}</span>
              </div>
              <span v-else>{{ $t('qr.create_qr') }}</span>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div v-else class="grid gap-6 md:grid-cols-2">
        <!-- QR Code Display -->
        <div 
          ref="qrDisplayRef"
          class="space-y-6"
        >
          <Card class="text-center">
            <CardContent>
              <div v-if="qrCodeDataUrl" class="flex justify-center">
                <img 
                  :src="qrCodeDataUrl" 
                  :alt="$t('qr.alt_text')"
                >
              </div>
              <div v-else class="py-12">
                <div class="mx-auto w-12 h-12 rounded-full border-b-2 animate-spin border-primary"/>
                <p class="mt-4 text-muted-foreground">{{ $t('qr.generating') }}</p>
              </div>
            </CardContent>
          </Card>

          <!-- QR Info -->
          <Card v-if="qrData" ref="qrInfoRef">
            <CardHeader>
              <CardTitle>{{ $t('qr.info_title') }}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div>
                <label class="block text-sm font-medium text-foreground">{{ $t('qr.destination_url') }}:</label>
                <p class="text-sm break-all text-muted-foreground">{{ qrData.originalUrl }}</p>
              </div>
              <div v-if="qrData.title">
                <label class="block text-sm font-medium text-foreground">{{ $t('qr.title') }}:</label>
                <p class="text-sm text-muted-foreground">{{ qrData.title }}</p>
              </div>
              <div v-if="qrData.description">
                <label class="block text-sm font-medium text-foreground">{{ $t('qr.description') }}:</label>
                <p class="text-sm text-muted-foreground">{{ qrData.description }}</p>
              </div>
              <div v-if="qrData.expiresAt">
                <label class="block text-sm font-medium text-foreground">{{ $t('qr.expires') }}:</label>
                <p class="text-sm text-muted-foreground">{{ formatDate(qrData.expiresAt) }}</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-foreground">{{ $t('qr.short_url') }}:</label>
                <div class="flex items-center mb-2 space-x-2 w-full min-w-0">
                  <input 
                    :value="shortUrl" 
                    readonly 
                    class="overflow-x-auto flex-1 px-3 py-2 min-w-0 max-w-full text-sm rounded border bg-muted border-border"
                  >
                  <Button 
                    size="sm"
                    @click="copyToClipboard"
                  >
                    {{ $t('qr.copy') }}
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <div class="flex flex-col space-y-3 w-full">
              <Button 
                class="w-full"
                @click="shareQR"
              >
              <Icon name="lucide:share-2" class="mr-2 w-4 h-4" />
              {{ $t('qr.share') }}
              </Button>
              <Button 
                variant="secondary"
                class="w-full"
                @click="createAnother"
              >
                {{ $t('qr.create_new') }}
              </Button>
              </div>
            </CardFooter>
          </Card>

        </div>

        <!-- Actions -->
        <div 
          ref="actionsRef"
          class="space-y-6"
        >
          <!-- Download Options -->
          <Card 
            ref="downloadCardRef"
            class=""
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.download_title') }}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <Button 
                :disabled="!qrCodeDataUrl"
                class="w-full"
                @click="downloadQR('png')"
              >
                {{ $t('qr.download_png') }}
              </Button>
              <Button 
                :disabled="!qrCodeDataUrl"
                variant="secondary"
                class="w-full"
                @click="downloadQR('svg')"
              >
                {{ $t('qr.download_svg') }}
              </Button>
            </CardContent>
          </Card>

          <!-- Upsell Card o User Actions -->
          <UpsellCard 
            v-if="!isAuthenticated"
            ref="upsellCardRef"
            :qr-code="qrData?.code"
            @register="handleRegister"
            @continue="handleContinue"
            @transfer="handleTransfer"
          />
          
          <!-- User Actions Card -->
          <Card 
            v-else
            ref="userActionsCardRef"
            class=""
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.user_actions_title') }}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <Button 
                class="w-full"
                @click="goToProfile"
              >
                <Icon name="lucide:user" class="mr-2 w-4 h-4" />
                {{ $t('qr.go_to_profile') }}
              </Button>
              <Button 
                v-if="qrData?.code"
                variant="secondary"
                class="w-full"
                @click="editQR"
              >
                <Icon name="lucide:edit" class="mr-2 w-4 h-4" />
                {{ $t('qr.edit_qr') }}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import QRCode from 'qrcode'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import UpsellCard from '~/components/common/UpsellCard.vue'
import { gsap } from 'gsap'
import type { QRData } from '~/types/qr'

// Obtener datos de la query string
const route = useRoute()

// Datos del formulario
const formData = ref({
  url: route.query.url as string || '',
  title: '',
  description: '',
  expirationDate: ''
})

// Store QR
const qrStore = useQRStore()

// Store de autenticación
const authStore = useAuthStore()

// Analytics con consentimiento
const { trackEngagement, trackConversion, trackError } = useAnalytics()

// Estado de autenticación
const isAuthenticated = computed(() => authStore.isAuthenticated)

// Estado del QR
const qrData = ref<QRData | null>(null)
const qrCodeDataUrl = ref('')
const shortUrl = ref('')
const isNewQR = ref(true)
const isLoading = ref(false)


// Referencias para animaciones
const headerBadgeRef = ref()
const headerTitleRef = ref()
const headerSubtitleRef = ref()
const qrDisplayRef = ref()
const qrInfoRef = ref()
const actionsRef = ref()
const downloadCardRef = ref()
const upsellCardRef = ref()
const userActionsCardRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  if (import.meta.client) {
    console.log('GSAP mounted on client in QR generator')
    
    // Animar badge del header
    if (headerBadgeRef.value) {
      gsap.fromTo(headerBadgeRef.value,
        { opacity: 0, y: 20, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 0.2 }
      )
    }
    
    // Animar título del header
    if (headerTitleRef.value) {
      gsap.fromTo(headerTitleRef.value,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.4 }
      )
    }
    
    // Animar subtítulo del header
    if (headerSubtitleRef.value) {
      gsap.fromTo(headerSubtitleRef.value,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.6 }
      )
    }
    
    // Animar display del QR
    if (qrDisplayRef.value) {
      gsap.fromTo(qrDisplayRef.value,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 0.8 }
      )
    }
    
    // Animar info del QR
    if (qrInfoRef.value) {
      gsap.fromTo(qrInfoRef.value,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 1.0 }
      )
    }
    
    // Animar acciones
    if (actionsRef.value) {
      gsap.fromTo(actionsRef.value,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 1.0 }
      )
    }
    
    // Animar card de descarga
    if (downloadCardRef.value) {
      gsap.fromTo(downloadCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.2 }
      )
    }
    
    // Animar card de upsell
    if (upsellCardRef.value) {
      gsap.fromTo(upsellCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.4 }
      )
    }
    
    // Animar card de acciones del usuario
    if (userActionsCardRef.value) {
      gsap.fromTo(userActionsCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.4 }
      )
    }
  }
})

// Verificar URL al cargar la página
onMounted(async () => {
  if (!formData.value.url) {
    // Si no hay URL, redirigir al inicio
    await navigateTo('/')
    return
  }
  
  // No generar QR automáticamente, mostrar formulario de configuración
  console.log('URL recibida:', formData.value.url)
})

// Generar código QR
const generateQRCode = async () => {
  try {
    isLoading.value = true
    
    // Verificar si el usuario está autenticado
    if (isAuthenticated.value) {
      // Usar la store para crear QR de usuario autenticado
      const response = await qrStore.createUserQR({
        originalUrl: formData.value.url,
        title: formData.value.title,
        description: formData.value.description,
        expiresAt: formData.value.expirationDate || undefined
      })
      
      if (response.success && response.qr) {
        isNewQR.value = true
        qrData.value = {
          code: response.qr.code || '',
          originalUrl: response.qr.originalUrl || '',
          title: response.qr.title || undefined,
          description: response.qr.description || undefined,
          shortUrl: response.qr.shortUrl || '',
          visits: response.qr.visits || 0,
          createdAt: response.qr.createdAt || new Date().toISOString(),
          isActive: response.qr.isActive || true,
          expiresAt: response.qr.expiresAt || undefined,
          userId: response.qr.userId
        }
        shortUrl.value = response.qr.shortUrl || ''
        
        // Track evento de QR generado exitosamente
        trackEngagement('qr_generated', {
          event_label: 'user_qr',
          value: 1
        })
        
        // Generar el código QR visual
        await generateQRImage()
        
        return
      }
    }
    
    // Si no está autenticado o falló la creación de usuario, usar QR anónimo
    const response = await qrStore.createAnonymousQR({
      originalUrl: formData.value.url,
      title: formData.value.title,
      description: formData.value.description,
      expiresAt: formData.value.expirationDate || undefined
    })
    
    if (response.success && response.qr) {
      isNewQR.value = response.isNew
      qrData.value = {
        code: response.qr.code || '',
        originalUrl: response.qr.originalUrl || '',
        title: response.qr.title || undefined,
        description: response.qr.description || undefined,
        shortUrl: response.qr.shortUrl || '',
        visits: response.qr.visits || 0,
        createdAt: response.qr.createdAt || new Date().toISOString(),
        isActive: response.qr.isActive || true,
        expiresAt: response.qr.expiresAt || undefined
      }
      shortUrl.value = response.qr.shortUrl || ''
      
      // Track evento de QR generado exitosamente
      trackEngagement('qr_generated', {
        event_label: isNewQR.value ? 'new_qr' : 'existing_qr',
        value: 1
      })
      
      // Generar el código QR visual
      await generateQRImage()
      
    } else {
      throw new Error('Error en la respuesta del servidor')
    }
    
  } catch (error) {
    console.error('Error generando QR:', error)
    // En caso de error, generar un QR básico
    await generateBasicQR()
  } finally {
    isLoading.value = false
  }
}

// Generar QR básico (fallback)
const generateBasicQR = async () => {
  try {
    qrCodeDataUrl.value = await QRCode.toDataURL(formData.value.url, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    })
    
    // Generar código alfanumérico único
    const generateAlphanumericCode = () => {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
      let result = ''
      for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length))
      }
      return result
    }

    // Crear datos básicos
    const tempQRData: QRData = {
      code: generateAlphanumericCode(),
      originalUrl: formData.value.url,
      title: formData.value.title,
      description: formData.value.description,
      shortUrl: `https://ulink.id/${generateAlphanumericCode()}`,
      visits: 0,
      createdAt: new Date().toISOString(),
      isActive: true,
      expiresAt: undefined
    }
    qrData.value = tempQRData
    shortUrl.value = `https://ulink.id/${tempQRData.code}`
    isNewQR.value = true // En fallback siempre es nuevo
  } catch (error) {
    console.error('Error generando QR básico:', error)
  }
}

// Generar imagen QR
const generateQRImage = async () => {
  try {
    qrCodeDataUrl.value = await qrStore.generateQRImage(shortUrl.value, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    })
  } catch (error) {
    console.error('Error generando imagen QR:', error)
  }
}

// Descargar QR
const downloadQR = async (format: 'png' | 'svg') => {
  if (!qrCodeDataUrl.value) return
  
  try {
    // Track evento de descarga
    trackEngagement('qr_download', {
      event_label: format,
      value: 1
    })
    
    if (format === 'png') {
      await qrStore.downloadQRPNG(qrCodeDataUrl.value, `qr-code-${Date.now()}.png`)
    } else if (format === 'svg') {
      await qrStore.downloadQRSVG(shortUrl.value, `qr-code-${Date.now()}.svg`)
    }
  } catch (error) {
    console.error('Error descargando QR:', error)
  }
}

// Copiar al portapapeles
const copyToClipboard = async () => {
  try {
    const success = await qrStore.copyToClipboard(shortUrl.value)
    if (success) {
      // Track evento de copia
      trackEngagement('qr_copy', {
        event_label: 'clipboard',
        value: 1
      })
      console.log('QR copiado exitosamente')
    } else {
      console.error('Error copiando QR')
    }
  } catch (error) {
    console.error('Error copiando QR:', error)
  }
}

// Compartir QR
const shareQR = async () => {
  try {
    // Track evento de compartir
    trackEngagement('qr_share', {
      event_label: 'share',
      value: 1
    })
    
    const success = await qrStore.shareQR({
      title: qrData.value?.title || $t('qr.share_title'),
      text: qrData.value?.description || $t('qr.share_text'),
      url: shortUrl.value
    })
    
    if (!success) {
      // Fallback: copiar al portapapeles
      await copyToClipboard()
    }
  } catch (error) {
    console.error($t('qr.share_error'), error)
  }
}


// Crear otro QR
const createAnother = () => {
  navigateTo('/')
}

// Ir al perfil del usuario
const goToProfile = () => {
  navigateTo('/user')
}

// Editar QR
const editQR = () => {
  if (qrData.value?.code) {
    navigateTo(`/user/qr/${qrData.value.code}/edit`)
  }
}

// Formatear fecha
const formatDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Handlers para upsell
const handleRegister = async () => {
  try {
    // Track evento de registro
    trackConversion('upsell_register_click', {
      event_label: 'upsell_card',
      value: 1
    })
    
    // Redirigir a registro con el QR actual
    navigateTo({
      path: '/auth/register',
      query: {
        qrCode: qrData.value?.code,
        returnUrl: '/qr-generator'
      }
    })
  } catch (error) {
    console.error('Error redirigiendo a registro:', error)
  }
}

const handleContinue = () => {
  // Track evento de continuar sin registro
  trackEngagement('upsell_continue_click', {
    event_label: 'upsell_card',
    value: 1
  })
  
  // Usuario decide continuar sin registro
    console.log('Continuando sin registro')
}

const handleTransfer = (success: boolean) => {
  if (success) {
    // Track evento de transferencia exitosa
    trackConversion('qr_transfer_success', {
      event_label: 'upsell_card',
      value: 1
    })
    console.log('QR transferido exitosamente')
    // Aquí podrías mostrar una notificación de éxito
  } else {
    // Track evento de error en transferencia
    trackError('qr_transfer_error', {
      event_label: 'upsell_card',
      value: 1
    })
    console.log('Error transfiriendo QR')
    // Aquí podrías mostrar un mensaje de error
  }
}
</script>