<template>
  <div class="min-h-screen bg-background flex items-center justify-center">
    <div class="text-center space-y-6">
      <!-- Spinner de carga -->
      <div v-if="isLoading" class="space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full border-4 border-primary border-t-transparent animate-spin"/>
        <h1 class="text-2xl font-semibold text-foreground">{{ $t('redirect.loading_title') }}</h1>
        <p class="text-muted-foreground">{{ $t('redirect.loading_subtitle') }}</p>
      </div>
      
      <!-- Error 404 -->
      <div v-else-if="error === 'not_found'" class="space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full bg-red-100 flex items-center justify-center">
          <Icon name="lucide:x" class="w-8 h-8 text-red-600" />
        </div>
        <h1 class="text-2xl font-semibold text-foreground">{{ $t('redirect.not_found_title') }}</h1>
        <p class="text-muted-foreground">{{ $t('redirect.not_found_subtitle') }}</p>
        <Button class="mt-4" @click="goHome">
          <Icon name="lucide:home" class="w-4 h-4 mr-2" />
          {{ $t('redirect.go_home') }}
        </Button>
      </div>
      
      <!-- QR inactivo -->
      <div v-else-if="error === 'inactive'" class="space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full bg-yellow-100 flex items-center justify-center">
          <Icon name="lucide:pause" class="w-8 h-8 text-yellow-600" />
        </div>
        <h1 class="text-2xl font-semibold text-foreground">{{ $t('redirect.inactive_title') }}</h1>
        <p class="text-muted-foreground">{{ $t('redirect.inactive_subtitle') }}</p>
        <Button class="mt-4" @click="goHome">
          <Icon name="lucide:home" class="w-4 h-4 mr-2" />
          {{ $t('redirect.go_home') }}
        </Button>
      </div>
      
      <!-- QR expirado -->
      <div v-else-if="error === 'expired'" class="space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full bg-orange-100 flex items-center justify-center">
          <Icon name="lucide:clock" class="w-8 h-8 text-orange-600" />
        </div>
        <h1 class="text-2xl font-semibold text-foreground">{{ $t('redirect.expired_title') }}</h1>
        <p class="text-muted-foreground">{{ $t('redirect.expired_subtitle') }}</p>
        <Button class="mt-4" @click="goHome">
          <Icon name="lucide:home" class="w-4 h-4 mr-2" />
          {{ $t('redirect.go_home') }}
        </Button>
      </div>
      
      <!-- Error genérico -->
      <div v-else-if="error" class="space-y-4">
        <div class="w-16 h-16 mx-auto rounded-full bg-red-100 flex items-center justify-center">
          <Icon name="lucide:alert-circle" class="w-8 h-8 text-red-600" />
        </div>
        <h1 class="text-2xl font-semibold text-foreground">{{ $t('redirect.error_title') }}</h1>
        <p class="text-muted-foreground">{{ $t('redirect.error_subtitle') }}</p>
        <Button class="mt-4" @click="goHome">
          <Icon name="lucide:home" class="w-4 h-4 mr-2" />
          {{ $t('redirect.go_home') }}
        </Button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

// Estado del componente
const isLoading = ref(true)
const error = ref<string | null>(null)

// Obtener el código del QR
const qrCode = route.params.code as string

// Función para ir al inicio
const goHome = () => {
  navigateTo('/')
}

// Cargar datos del QR y redirigir
const loadQRAndRedirect = async () => {
  try {
    isLoading.value = true
    
    // Intentar redirección del lado del servidor
    const response = await $fetch(`/api/redirect/${qrCode}`, {
      method: 'GET',
      redirect: 'manual' // Evitar redirección automática del cliente
    })
    
    // Si llegamos aquí, algo salió mal
    error.value = 'generic'
    
  } catch (err: any) {
    console.error('Error cargando QR:', err)
    
    // Manejar errores específicos basados en el código de estado
    if (err.statusCode === 404) {
      error.value = 'not_found'
    } else if (err.statusCode === 410) {
      // Para código 410, necesitamos determinar si es inactivo o expirado
      // basándonos en el mensaje de error
      if (err.statusMessage?.includes('inactivo')) {
        error.value = 'inactive'
      } else if (err.statusMessage?.includes('expirado')) {
        error.value = 'expired'
      } else {
        error.value = 'inactive' // Por defecto, asumir inactivo
      }
    } else {
      error.value = 'generic'
    }
  } finally {
    isLoading.value = false
  }
}

// Ejecutar al montar el componente
onMounted(() => {
  loadQRAndRedirect()
})

// Meta de la página
definePageMeta({
  layout: 'default', // Usar layout por defecto para mostrar errores correctamente
  middleware: 'redirect' // Aplicar middleware de redirección
})
</script>