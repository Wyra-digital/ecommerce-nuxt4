<template>
  <div class="overflow-x-hidden py-10 min-h-screen lg:py-20 bg-background">
    <div class="container max-w-4xl">
      <!-- Header -->
      <div class="mb-12 text-center">
        <div 
          ref="headerBadgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:edit" class="w-4 h-4" />
          <span>{{ $t('qr.edit.badge') }}</span>
        </div>
        <h1 
          ref="headerTitleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          {{ qrData?.title || 'Mi Código QR' }}
        </h1>
        <p 
          ref="headerSubtitleRef"
          class="mb-8 text-xl text-muted-foreground"
        >
          {{ $t('qr.edit.basic_info_subtitle') }}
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
          <span>{{ $t('qr.edit.back_dashboard') }}</span>
        </Button>
        
        <div class="flex items-center space-x-2">
          <Button
            variant="outline"
            @click="testQR"
          >
            <Icon name="lucide:external-link" class="w-4 h-4 mr-2" />
            {{ $t('qr.edit.test_qr') }}
          </Button>
          <Button
            :disabled="isLoading"
            @click="saveChanges"
          >
            <div v-if="isLoading" class="flex items-center space-x-2">
              <div class="w-4 h-4 rounded-full border-2 border-white animate-spin border-t-transparent" />
              <span>{{ $t('qr.edit.saving') }}</span>
            </div>
            <span v-else>{{ $t('qr.edit.save_changes') }}</span>
          </Button>
        </div>
      </div>

      <div class="grid gap-8 lg:grid-cols-3">
        <!-- Formulario principal -->
        <div 
          ref="formRef"
          class="lg:col-span-2 space-y-6"
        >
          <!-- Información básica -->
          <Card 
            ref="basicInfoCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.edit.basic_info') }}</CardTitle>
              <p class="text-sm text-muted-foreground">
                {{ $t('qr.edit.basic_info_subtitle') }}
              </p>
            </CardHeader>
            <CardContent class="space-y-4">
              <div>
                <label for="title" class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('qr.edit.title_label') }}
                </label>
                <Input
                  id="title"
                  v-model="formData.title"
                  :placeholder="$t('qr.edit.title_placeholder')"
                  class="w-full"
                />
                <p class="text-xs text-muted-foreground mt-1">
                  {{ $t('qr.edit.title_help') }}
                </p>
              </div>
              
              <div>
                <label for="description" class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('qr.edit.description_label') }}
                </label>
                <textarea
                  id="description"
                  v-model="formData.description"
                  :placeholder="$t('qr.edit.description_placeholder')"
                  rows="3"
                  class="flex w-full rounded-md border border-border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
                <p class="text-xs text-muted-foreground mt-1">
                  {{ $t('qr.edit.description_help') }}
                </p>
              </div>
            </CardContent>
          </Card>

          <!-- URL de destino -->
          <Card 
            ref="urlCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.edit.destination_url') }}</CardTitle>
              <p class="text-sm text-muted-foreground">
                {{ $t('qr.edit.destination_subtitle') }}
              </p>
            </CardHeader>
            <CardContent class="space-y-4">
              <div>
                <label for="originalUrl" class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('qr.edit.url_label') }}
                </label>
                <Input
                  id="originalUrl"
                  v-model="formData.originalUrl"
                  type="url"
                  :placeholder="$t('qr.edit.url_placeholder')"
                  class="w-full"
                  :class="{ 'border-red-500': urlError }"
                />
                <p v-if="urlError" class="text-xs text-red-500 mt-1">
                  {{ urlError }}
                </p>
                <p v-else class="text-xs text-muted-foreground mt-1">
                  {{ $t('qr.edit.url_help') }}
                </p>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('qr.edit.short_url_label') }}
                </label>
                <div class="flex items-center space-x-2">
                  <input 
                    :value="qrData?.shortUrl" 
                    readonly 
                    class="flex-1 px-3 py-2 text-sm rounded border bg-muted border-border"
                  >
                  <Button 
                    size="sm"
                    @click="copyToClipboard(qrData?.shortUrl || '')"
                  >
                    <Icon name="lucide:copy" class="w-4 h-4" />
                  </Button>
                </div>
                <p class="text-xs text-muted-foreground mt-1">
                  {{ $t('qr.edit.short_url_help') }}
                </p>
              </div>
            </CardContent>
          </Card>

          <!-- Configuración avanzada -->
          <Card 
            ref="advancedCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.edit.advanced_config') }}</CardTitle>
              <p class="text-sm text-muted-foreground">
                {{ $t('qr.edit.advanced_subtitle') }}
              </p>
            </CardHeader>
            <CardContent class="space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <label class="text-sm font-medium text-foreground">
                    {{ $t('qr.edit.qr_status_label') }}
                  </label>
                  <p class="text-xs text-muted-foreground">
                    {{ $t('qr.edit.qr_status_help') }}
                  </p>
                </div>
                <div class="flex items-center space-x-3">
                  <Switch
                    :id="`isActive-${route.params.code}`"
                    :model-value="formData.isActive"
                    @update:model-value="(value) => formData.isActive = value"
                  />
                  <label :for="`isActive-${route.params.code}`" class="text-sm font-medium">
                    {{ formData.isActive ? $t('common.active') : $t('common.inactive') }}
                  </label>
                </div>
              </div>
              
              <div>
                <label for="expirationDate" class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('qr.edit.expiration_label') }}
                </label>
                <Input
                  id="expirationDate"
                  v-model="formData.expirationDate"
                  type="date"
                  class="w-full"
                />
                <p class="text-xs text-muted-foreground mt-1">
                  {{ $t('qr.edit.expiration_help') }}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <!-- Sidebar -->
        <div 
          ref="sidebarRef"
          class="space-y-6"
        >
          <!-- Vista previa del QR -->
          <Card 
            ref="previewCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.edit.preview') }}</CardTitle>
            </CardHeader>
            <CardContent class="text-center space-y-4">
              <div class="flex justify-center">
                <div v-if="qrCodeDataUrl" class="p-4 bg-white rounded-lg shadow-sm">
                  <img 
                    :src="qrCodeDataUrl" 
                    alt="Código QR"
                    class="w-32 h-32"
                  >
                </div>
                <div v-else class="w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
                  <div class="w-6 h-6 rounded-full border-b-2 animate-spin border-primary"/>
                </div>
              </div>
              
              <div class="text-sm">
                <p class="font-medium text-foreground">{{ formData.title || 'Sin título' }}</p>
                <p class="text-muted-foreground truncate">{{ formData.originalUrl }}</p>
              </div>
            </CardContent>
          </Card>

          <!-- Información del QR -->
          <Card 
            ref="infoCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.edit.qr_info') }}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('qr.edit.code_label') }}</span>
                <span class="text-sm font-mono">{{ qrData?.code }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('qr.edit.visits_label') }}</span>
                <span class="text-sm font-medium">{{ qrData?.visits || 0 }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('qr.edit.created_label') }}</span>
                <span class="text-sm">{{ formatDate(qrData?.createdAt || '') }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('qr.edit.status_label') }}</span>
                <span class="text-sm" :class="formData.isActive ? 'text-green-500' : 'text-red-500'">
                  {{ formData.isActive ? $t('common.active') : $t('common.inactive') }}
                </span>
              </div>
            </CardContent>
          </Card>

          <!-- Acciones -->
          <Card 
            ref="actionsCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('qr.edit.actions') }}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <Button 
                class="w-full"
                @click="testQR"
              >
                <Icon name="lucide:external-link" class="w-4 h-4 mr-2" />
                {{ $t('qr.edit.test_qr') }}
              </Button>
              
              <Button 
                variant="outline"
                class="w-full"
                @click="downloadQR('png')"
              >
                <Icon name="lucide:download" class="w-4 h-4 mr-2" />
                {{ $t('qr.download_png') }}
              </Button>
              
              <Button 
                variant="outline"
                class="w-full"
                @click="downloadQR('svg')"
              >
                <Icon name="lucide:download" class="w-4 h-4 mr-2" />
                {{ $t('qr.download_svg') }}
              </Button>
            </CardContent>
          </Card>

          <!-- Eliminar QR -->
          <Card 
            ref="dangerCardRef"
            class="border-red-200"
          >
            <CardHeader>
              <CardTitle class="text-red-600">{{ $t('qr.edit.delete_qr') }}</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-sm text-muted-foreground mb-4">
                {{ $t('qr.edit.delete_confirm_desc') }}
              </p>
              <AlertDialog @open-auto-focus="checkDeleteRequirement">
                <AlertDialogTrigger as-child>
                  <Button 
                    variant="outline"
                    size="sm"
                    class="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Icon name="lucide:trash-2" class="w-4 h-4 mr-2" />
                    {{ $t('qr.edit.delete_button') }}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>{{ $t('qr.edit.delete_confirm_title') }}</AlertDialogTitle>
                    <AlertDialogDescription>
                      {{ $t('qr.edit.delete_confirm_desc2') }}
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  
                  <!-- Verificar si necesita contraseña -->
                  <div v-if="needsPasswordForDeletion" class="space-y-4">
                    <div>
                      <label for="deletePassword" class="block text-sm font-medium text-foreground mb-2">
                        {{ $t('user.profile.current_password') }}
                      </label>
                      <Input
                        id="deletePassword"
                        v-model="deletePassword"
                        type="password"
                        :placeholder="$t('qr.edit.password_placeholder')"
                        class="w-full"
                      />
                      <p class="text-xs text-muted-foreground mt-1">
                        {{ $t('qr.edit.password_help') }}
                      </p>
                    </div>
                  </div>
                  
                  <!-- Mensaje para usuarios de Google sin contraseña -->
                  <div v-else-if="isGoogleUserWithoutPassword" class="space-y-4">
                    <div class="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p class="text-sm text-yellow-800">
                        {{ $t('user.profile.google_password_required') }}
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      class="w-full"
                      @click="goToSetPassword"
                    >
                      {{ $t('user.profile.set_password') }}
                    </Button>
                  </div>
                  
                  <AlertDialogFooter>
                    <AlertDialogCancel>{{ $t('common.cancel') }}</AlertDialogCancel>
                    <AlertDialogAction 
                      v-if="!isGoogleUserWithoutPassword"
                      class="bg-red-600 hover:bg-red-700"
                      :disabled="needsPasswordForDeletion && !deletePassword"
                      @click="confirmDeleteQR"
                    >
                      {{ $t('qr.edit.delete_button') }}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { gsap } from 'gsap'
import type { QRData } from '~/types/qr'

const route = useRoute()
const qrStore = useQRStore()
const authStore = useAuthStore()
const { getAccessToken } = useAuthToken()

// Estado del componente
const qrData = ref<QRData | null>(null)
const qrCodeDataUrl = ref('')
const isLoading = ref(false)
const urlError = ref('')

// Estado para eliminación de QR
const deletePassword = ref('')
const needsPasswordForDeletion = ref(false)
const isGoogleUserWithoutPassword = ref(false)

// Datos del formulario
const formData = ref<{
  title: string
  description: string
  originalUrl: string
  isActive: boolean
  expirationDate: string
}>({
  title: '',
  description: '',
  originalUrl: '',
  isActive: true,
  expirationDate: ''
})

// Referencias para animaciones
const headerBadgeRef = ref()
const headerTitleRef = ref()
const headerSubtitleRef = ref()
const controlsRef = ref()
const formRef = ref()
const basicInfoCardRef = ref()
const urlCardRef = ref()
const advancedCardRef = ref()
const sidebarRef = ref()
const previewCardRef = ref()
const infoCardRef = ref()
const actionsCardRef = ref()
const dangerCardRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  if (import.meta.client) {
    console.log('GSAP mounted on client in QR edit')
    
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
    
    // Animar formulario
    if (formRef.value) {
      gsap.fromTo(formRef.value,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 1.0 }
      )
    }
    
    // Animar sidebar
    if (sidebarRef.value) {
      gsap.fromTo(sidebarRef.value,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.8, delay: 1.2 }
      )
    }
    
    // Animar cards individuales
    if (basicInfoCardRef.value) {
      gsap.fromTo(basicInfoCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.4 }
      )
    }
    
    if (urlCardRef.value) {
      gsap.fromTo(urlCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.6 }
      )
    }
    
    if (advancedCardRef.value) {
      gsap.fromTo(advancedCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.8 }
      )
    }
    
    if (previewCardRef.value) {
      gsap.fromTo(previewCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 2.0 }
      )
    }
    
    if (infoCardRef.value) {
      gsap.fromTo(infoCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 2.2 }
      )
    }
    
    if (actionsCardRef.value) {
      gsap.fromTo(actionsCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 2.4 }
      )
    }
    
    if (dangerCardRef.value) {
      gsap.fromTo(dangerCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 2.6 }
      )
    }
  }
  
  // Cargar datos del QR
  loadQRData()
})

// Cargar datos del QR
const loadQRData = async () => {
  try {
    isLoading.value = true
    const qrCode = route.params.code as string
    
    // Llamada real a la API usando composable de tokens
    const token = getAccessToken()
    console.log('Token obtenido:', token ? 'Token presente' : 'Token ausente')
    console.log('Código QR:', qrCode)
    
    const response = await $fetch<{
      success: boolean
      data: {
        qr: {
          code: string
          originalUrl: string
          shortUrl: string
          title?: string
          description?: string
          visits: number
          createdAt: string
          userId: string
          isActive: boolean
          expiresAt?: string
        }
      }
    }>(`/api/qr/${qrCode}`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    
    if (response.success && response.data?.qr) {
      const qr = response.data.qr
      qrData.value = {
        code: qr.code,
        originalUrl: qr.originalUrl,
        title: qr.title,
        description: qr.description,
        shortUrl: qr.shortUrl,
        visits: qr.visits || 0,
        createdAt: qr.createdAt,
        userId: qr.userId,
        isActive: qr.isActive,
        expiresAt: qr.expiresAt
      }
      
      // Llenar formulario con datos existentes
      formData.value = {
        title: qrData.value?.title || '',
        description: qrData.value?.description || '',
        originalUrl: qrData.value?.originalUrl || '',
        isActive: qrData.value?.isActive ?? true,
        expirationDate: (qrData.value?.expiresAt ? new Date(qrData.value.expiresAt).toISOString().split('T')[0] : '') || ''
      }
      
      // Generar imagen QR
      await generateQRImage()
    } else {
      throw new Error('No se pudo cargar el QR')
    }
    
  } catch (error) {
    console.error('Error cargando datos del QR:', error)
    // Redirigir al dashboard si hay error
    await navigateTo('/user')
  } finally {
    isLoading.value = false
  }
}

// Generar imagen QR
const generateQRImage = async () => {
  try {
    if (qrData.value?.shortUrl) {
      qrCodeDataUrl.value = await qrStore.generateQRImage(qrData.value.shortUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
    }
  } catch (error) {
    console.error('Error generando imagen QR:', error)
  }
}

// Validar URL
const validateURL = (url: string): boolean => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Formatear fecha
const formatDate = (dateString: string) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
}

// Volver atrás
const goBack = () => {
  navigateTo('/user')
}

// Guardar cambios
const saveChanges = async () => {
  try {
    // Validar URL
    if (!validateURL(formData.value.originalUrl)) {
      urlError.value = $t('qr.edit.invalid_url')
      return
    }
    
    urlError.value = ''
    isLoading.value = true
    
    const qrCode = route.params.code as string
    const token = useCookie('token').value
    
    // Llamada real a la API para actualizar el QR
    const response = await $fetch<{
      success: boolean
      data: {
        qr: QRData
      }
      message: string
    }>(`/api/qr/${qrCode}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      body: {
        title: formData.value.title,
        description: formData.value.description,
        originalUrl: formData.value.originalUrl,
        isActive: formData.value.isActive,
        expiresAt: formData.value.expirationDate || null
      }
    })
    
    if (response.success) {
      console.log('QR actualizado exitosamente')
      // Redirigir al dashboard
      await navigateTo('/user')
    }
    
  } catch (error) {
    console.error('Error guardando cambios:', error)
    alert('Error al guardar los cambios. Por favor, intenta de nuevo.')
  } finally {
    isLoading.value = false
  }
}

// Probar QR
const testQR = () => {
  if (qrData.value?.shortUrl) {
    window.open(qrData.value.shortUrl, '_blank')
  }
}

// Descargar QR
const downloadQR = async (format: 'png' | 'svg') => {
  try {
    if (qrData.value) {
      if (format === 'png') {
        await qrStore.downloadQRPNG(qrCodeDataUrl.value, `qr-${qrData.value.code}.png`)
      } else if (format === 'svg') {
        await qrStore.downloadQRSVG(qrData.value.shortUrl, `qr-${qrData.value.code}.svg`)
      }
    }
  } catch (error) {
    console.error('Error descargando QR:', error)
  }
}

// Copiar al portapapeles
const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    console.log('Texto copiado al portapapeles')
  } catch (error) {
    console.error('Error copiando al portapapeles:', error)
  }
}

// Verificar si el usuario necesita contraseña para eliminar QR
const checkDeleteRequirement = async () => {
  try {
    // Verificar información real del usuario desde el store
    if (!authStore.user) {
      console.warn('Usuario no encontrado en el store')
      return
    }

    // Obtener información del perfil del usuario
    const token = getAccessToken()
    const response = await $fetch<{
      success: boolean
      data: {
        user: {
          email: string
          hasPassword: boolean
          authProvider?: string
        }
      }
    }>('/api/user/profile', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })

    if (response.success && response.data?.user) {
      const user = response.data.user
      const hasPassword = user.hasPassword
      const isGoogleUser = user.authProvider === 'google'
      
      // Si es usuario de Google sin contraseña, necesita establecer una
      if (isGoogleUser && !hasPassword) {
        isGoogleUserWithoutPassword.value = true
        needsPasswordForDeletion.value = false
      } 
      // Si tiene contraseña (de cualquier tipo), requiere validación
      else if (hasPassword) {
        needsPasswordForDeletion.value = true
        isGoogleUserWithoutPassword.value = false
      } 
      // Usuario normal sin requisitos especiales
      else {
        needsPasswordForDeletion.value = false
        isGoogleUserWithoutPassword.value = false
      }
    }
  } catch (error) {
    console.error('Error verificando requisitos de eliminación:', error)
    // En caso de error, asumir que requiere contraseña por seguridad
    needsPasswordForDeletion.value = true
    isGoogleUserWithoutPassword.value = false
  }
}

// Ir a establecer contraseña
const goToSetPassword = () => {
  navigateTo('/auth/forgot-password')
}

// Confirmar eliminación de QR
const confirmDeleteQR = async () => {
  try {
    isLoading.value = true
    
    const qrCode = route.params.code as string
    const token = getAccessToken()
    
    // Preparar datos para la API
    const deleteData: {
      password?: string
    } = {}
    
    if (needsPasswordForDeletion.value && deletePassword.value) {
      deleteData.password = deletePassword.value
    }
    
    // Llamar a la API para eliminar el QR (endpoint correcto)
    const response = await $fetch<{success: boolean, message: string}>(`/api/qr/${qrCode}`, {
      method: 'DELETE',
      body: deleteData,
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    
    if (response.success) {
      console.log('QR eliminado exitosamente')
      // Redirigir al dashboard
      await navigateTo('/user')
    }
    
  } catch (error: unknown) {
    console.error('Error eliminando QR:', error)
    
    // Mostrar error específico
    const errorObj = error as { statusCode?: number }
    if (errorObj.statusCode === 401) {
      alert($t('user.profile.incorrect_password'))
    } else if (errorObj.statusCode === 400) {
      alert($t('qr.edit.password_required'))
    } else {
      alert($t('qr.edit.delete_error'))
    }
  } finally {
    isLoading.value = false
  }
}


definePageMeta({
  layout: 'default',
  middleware: 'auth'
})
</script>
