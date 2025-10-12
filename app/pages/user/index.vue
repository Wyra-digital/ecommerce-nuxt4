<template>
  <div class="overflow-x-hidden py-10 min-h-screen lg:py-20 bg-background">
    <div class="container max-w-4xl">
      <!-- Header -->
      <div class="mb-12 text-center">
        <div 
          ref="headerBadgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:qr-code" class="w-4 h-4" />
          <span>{{ $t('user.dashboard.badge') }}</span>
        </div>
        <h1 
          ref="headerTitleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          {{ $t('user.dashboard.title') }}
        </h1>
        <p 
          ref="headerSubtitleRef"
          class="mb-8 text-xl text-muted-foreground"
        >
          {{ $t('user.dashboard.subtitle') }}
        </p>
      </div>

      <!-- Controles -->
      <div 
        ref="controlsRef"
        class="mb-8 flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0"
      >
        <div class="flex items-center space-x-4">
          <Input
            v-model="searchQuery"
            :placeholder="$t('user.dashboard.search_placeholder')"
            class="w-64"
          >
            <Icon name="lucide:search" class="w-4 h-4" />
          </Input>
          
          <Select v-model="sortBy">
            <SelectTrigger class="w-40">
              <SelectValue :placeholder="$t('user.dashboard.sort_by')" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="createdAt">{{ $t('user.dashboard.sort_date') }}</SelectItem>
              <SelectItem value="visits">{{ $t('user.dashboard.sort_visits') }}</SelectItem>
              <SelectItem value="title">{{ $t('user.dashboard.sort_title') }}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Button
          class="flex items-center space-x-2"
          @click="createNewQR"
        >
          <Icon name="lucide:plus" class="w-4 h-4" />
          <span>{{ $t('user.dashboard.new_qr') }}</span>
        </Button>
      </div>

      <!-- Lista de QRs -->
      <div 
        ref="listRef"
        class="space-y-6"
      >
        <!-- Grid de QRs -->
        <div 
          ref="gridRef"
          class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          <Card 
            v-for="(qr, index) in filteredQRs" 
            :key="qr.code"
            :ref="`qrCard${index}`"
            class="group hover:shadow-lg transition-all duration-200"
          >
            <CardContent>
              <div class="flex items-start justify-between mb-3">
                <div class="flex-1 min-w-0">
                  <h3 class="font-semibold text-foreground truncate">
                    {{ qr.title || 'Sin título' }}
                  </h3>
                  <p class="text-sm text-muted-foreground truncate">
                    {{ qr.originalUrl }}
                  </p>
                </div>
                <div class="flex items-center space-x-1">
                  <Badge variant="secondary" class="text-xs">
                    {{ qr.visits }} {{ $t('user.dashboard.visits') }}
                  </Badge>
                </div>
              </div>
              
              <!-- QR Code Preview -->
              <div class="flex justify-center mb-3">
                <div class="w-24 h-24 bg-white rounded-lg border flex items-center justify-center overflow-hidden">
                  <img 
                    v-if="qrImages[qr.code]" 
                    :src="qrImages[qr.code]" 
                    :alt="`QR Code for ${qr.title || 'Sin título'}`"
                    class="w-full h-full object-contain"
                  >
                  <div v-else class="w-full h-full bg-muted flex items-center justify-center">
                    <Icon name="lucide:qr-code" class="w-8 h-8 text-muted-foreground" />
                  </div>
                </div>
              </div>
              
              <!-- Short URL -->
              <div class="mb-3">
                <div class="flex items-center space-x-2">
                  <input 
                    :value="qr.shortUrl" 
                    readonly 
                    class="flex-1 text-xs px-3 py-1 rounded-md border bg-muted border-border"
                    placeholder="URL corta"
                  >
                  <Button 
                    size="sm"
                    variant="ghost"
                    @click="copyToClipboard(qr.shortUrl)"
                  >
                    <Icon name="lucide:copy" class="w-3 h-3" />
                  </Button>
                </div>
              </div>
              
              <!-- Actions -->
              <div class="flex space-x-2">
                <Button 
                  size="sm"
                  class="flex-1"
                  @click="editQR(qr.code)"
                >
                  <Icon name="lucide:edit" class="w-3 h-3 mr-1" />
                  {{ $t('user.dashboard.edit') }}
                </Button>
                <Button 
                  size="sm"
                  variant="outline"
                  class="flex-1"
                  @click="shareQR(qr.shortUrl, qr.title)"
                >
                  <Icon name="lucide:share-2" class="w-3 h-3 mr-1" />
                  {{ $t('user.dashboard.share') }}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <!-- Empty State -->
        <div 
          v-if="!isLoading && qrList.length === 0"
          ref="emptyStateRef"
          class="text-center py-12"
        >
          <div class="flex justify-center mb-4">
            <div class="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
              <Icon name="lucide:qr-code" class="w-8 h-8 text-muted-foreground" />
            </div>
          </div>
          <h3 class="text-lg font-semibold text-foreground mb-2">
            {{ $t('user.dashboard.empty_title') }}
          </h3>
          <p class="text-muted-foreground mb-6">
            {{ $t('user.dashboard.empty_subtitle') }}
          </p>
          <Button @click="createNewQR">
            <Icon name="lucide:plus" class="w-4 h-4 mr-2" />
            {{ $t('user.dashboard.create_first') }}
          </Button>
        </div>

        <!-- Loading State -->
        <div 
          v-if="isLoading"
          ref="loadingRef"
          class="flex flex-col items-center justify-center py-20"
        >
          <Spinner class="w-12 h-12 text-primary mb-4" />
          <p class="text-lg font-medium text-foreground mb-2">
            {{ $t('user.dashboard.loading') }}
          </p>
          <p class="text-sm text-muted-foreground">
            {{ $t('user.dashboard.loading_desc') }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { gsap } from 'gsap'

// Usar composable del dashboard
const {
  qrList,
  isLoading,
  loadUserQRs,
  filterQRs
} = useUserDashboard()

// Usar composable para generar imágenes QR
const { generateQRImage } = useQRImage()

// Estado del componente
const searchQuery = ref('')
const sortBy = ref('createdAt')

// Estado para las imágenes QR
const qrImages = ref<Record<string, string>>({})

// QRs filtrados
const filteredQRs = computed(() => {
  return filterQRs(searchQuery.value, sortBy.value)
})

// Generar imagen QR para un código específico
const generateQRForCode = async (qrCode: string, shortUrl: string) => {
  try {
    // Solo ejecutar en el cliente
    if (!import.meta.client) return
    
    // Validar que shortUrl tenga un valor
    if (!shortUrl || shortUrl === '' || shortUrl === 'undefined') {
      console.warn('shortUrl vacío para el QR:', qrCode)
      return
    }
    
    if (!qrImages.value[qrCode]) {
      const qrImage = await generateQRImage(shortUrl, {
        width: 192,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
      qrImages.value[qrCode] = qrImage
    }
  } catch (error) {
    console.error('Error generando QR para código:', qrCode, 'shortUrl:', shortUrl, error)
  }
}

// Generar imágenes QR para todos los códigos
const generateAllQRImages = async () => {
  // Solo ejecutar en el cliente
  if (!import.meta.client) return
  
  if (qrList.value && qrList.value.length > 0) {
    const promises = qrList.value.map(qr => 
      generateQRForCode(qr.code, qr.shortUrl)
    )
    await Promise.all(promises)
  }
}

// Referencias para animaciones
const headerBadgeRef = ref()
const headerTitleRef = ref()
const headerSubtitleRef = ref()
const controlsRef = ref()
const listRef = ref()
const gridRef = ref()
const emptyStateRef = ref()
const loadingRef = ref()

// Inicializar GSAP en el cliente
onMounted(async () => {
  // Solo ejecutar en el cliente
  if (!import.meta.client) return
  
  console.log('GSAP mounted on client in user dashboard')
  
  // Animar badge
  if (headerBadgeRef.value) {
    gsap.fromTo(headerBadgeRef.value, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, delay: 0.2 }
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
  
  // Animar lista
  if (listRef.value) {
    gsap.fromTo(listRef.value,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, delay: 1.0 }
    )
  }
  
  // Cargar datos
  await loadUserQRs()
  
  // Generar imágenes QR después de cargar los datos
  await generateAllQRImages()
})

// Watcher para generar imágenes QR cuando cambien los datos
watch(qrList, async (newQRList) => {
  // Solo ejecutar en el cliente
  if (!import.meta.client) return
  
  if (newQRList && newQRList.length > 0) {
    await generateAllQRImages()
  }
}, { deep: true })

// Crear nuevo QR
const createNewQR = () => {
  navigateTo('/')
}

// Copiar al portapapeles
const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text)
    console.log('Enlace copiado al portapapeles')
  } catch (error) {
    console.error('Error copiando al portapapeles:', error)
  }
}

// Editar QR
const editQR = (qrCode: string) => {
  navigateTo(`/user/qr/${qrCode}/edit`)
}

// Compartir QR usando Web Share API
const shareQR = async (shortUrl: string, title?: string) => {
  try {
    if (navigator.share) {
      await navigator.share({
        title: title || 'Código QR',
        text: 'Revisa este código QR',
        url: shortUrl
      })
    } else {
      // Fallback: copiar al portapapeles
      await navigator.clipboard.writeText(shortUrl)
      console.log('Enlace copiado al portapapeles (fallback)')
    }
  } catch (error) {
    console.error('Error compartiendo:', error)
    // Fallback: copiar al portapapeles
    try {
      await navigator.clipboard.writeText(shortUrl)
      console.log('Enlace copiado al portapapeles (fallback)')
    } catch (fallbackError) {
      console.error('Error en fallback:', fallbackError)
    }
  }
}

definePageMeta({
  layout: 'default',
  middleware: 'auth'
})
</script>