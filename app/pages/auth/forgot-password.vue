<template>
  <div class="mx-auto w-full max-w-md">
    <!-- Header -->
    <div 
      ref="headerRef"
      class="mb-8 text-center"
    >
      <h1 class="mb-4 text-3xl font-bold text-foreground">
        {{ $t('auth.forgot_password.title') }}
      </h1>
      <p class="text-muted-foreground">
        {{ $t('auth.forgot_password.subtitle') }}
      </p>
    </div>

    <!-- Forgot Password Form -->
    <div 
      ref="formRef"
      class="space-y-6"
    >
      <form class="space-y-4" @submit.prevent="handleForgotPassword">
          <!-- Email Field -->
          <div class="space-y-2">
            <label for="email" class="block text-sm font-medium text-foreground">
              {{ $t('auth.forgot_password.email') }}
            </label>
            <Input
              id="email"
              v-model="formData.email"
              type="email"
              :placeholder="$t('auth.forgot_password.email')"
              required
              class="w-full"
            />
          </div>

          <!-- Submit Button -->
          <Button
            type="submit"
            :disabled="isLoading"
            class="w-full"
          >
            <div v-if="isLoading" class="flex items-center space-x-2">
              <div class="w-4 h-4 rounded-full border-2 border-white animate-spin border-t-transparent" />
              <span>{{ $t('auth.forgot_password.sending') }}</span>
            </div>
            <span v-else>{{ $t('auth.forgot_password.send_button') }}</span>
          </Button>
        </form>

        <!-- Back to Login -->
        <div class="text-center">
          <p class="text-sm text-muted-foreground">
            {{ $t('auth.forgot_password.remember_password') }} 
            <NuxtLink 
              to="/auth/login" 
              class="font-medium text-primary hover:underline"
            >
              {{ $t('auth.forgot_password.login_link') }}
            </NuxtLink>
          </p>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Input } from '@/components/ui/input'
import { toast } from 'vue-sonner'
import { gsap } from 'gsap'

interface ApiError {
  data?: {
    message?: string
  }
  message?: string
}

// Estado del formulario
const formData = ref({
  email: ''
})

const isLoading = ref(false)

// Referencias para animaciones
const headerRef = ref()
const formRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  if (import.meta.client) {
    console.log('GSAP mounted on client in forgot-password')
    
    // Animar header
    if (headerRef.value) {
      gsap.fromTo(headerRef.value,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
      )
    }
    
    // Animar formulario
    if (formRef.value) {
      gsap.fromTo(formRef.value,
        { opacity: 0, y: 40, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: 0.4 }
      )
    }
  }
})

// Manejar recuperación de contraseña
const handleForgotPassword = async () => {
  if (!formData.value.email) {
    toast.error($t('errors.validation'), { dismissible: true })
    return
  }
  
  try {
    isLoading.value = true
    
    // Llamar al endpoint de recuperación de contraseña
    const { data } = await $fetch('/api/auth/password/forgot', {
      method: 'POST',
      body: {
        email: formData.value.email
      }
    })
    
    // Mostrar toast de éxito
    toast.success($t('common.success'), { dismissible: true })
    
  } catch (error: unknown) {
    console.error('Error en recuperación de contraseña:', error)
    
    // Mostrar toast de error específico
    const apiError = error as ApiError
    const errorMessage = apiError?.data?.message || apiError?.message || $t('errors.generic')
    toast.error(errorMessage, { dismissible: true })
  } finally {
    isLoading.value = false
  }
}

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})
</script>