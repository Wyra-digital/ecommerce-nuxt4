<template>
  <div class="mx-auto w-full max-w-md">
    <!-- Header -->
    <div 
      ref="headerRef"
      class="mb-8 text-center"
    >
      <h1 class="mb-4 text-3xl font-bold text-foreground">
        {{ $t('auth.login.title') }}
      </h1>
      <p class="text-muted-foreground">
        {{ $t('auth.login.subtitle') }}
      </p>
    </div>

    <!-- Login Form -->
    <div 
      ref="formRef"
      class="space-y-6"
    >
      <form class="space-y-4" @submit.prevent="handleLogin">
          <!-- Email Field -->
          <div class="space-y-2">
            <label for="email" class="block text-sm font-medium text-foreground">
              {{ $t('auth.login.email') }}
            </label>
            <Input
              id="email"
              v-model="formData.email"
              type="email"
              :placeholder="$t('auth.login.email')"
              required
              class="w-full"
            />
          </div>

          <!-- Password Field -->
          <div class="space-y-2">
            <label for="password" class="block text-sm font-medium text-foreground">
              {{ $t('auth.login.password') }}
            </label>
            <div class="relative">
              <Input
                id="password"
                v-model="formData.password"
                :type="showPassword ? 'text' : 'password'"
                :placeholder="$t('auth.login.password_placeholder')"
                required
                class="w-full pr-10"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                @click="showPassword = !showPassword"
              >
                <Icon 
                  :name="showPassword ? 'lucide:eye-off' : 'lucide:eye'" 
                  class="w-4 h-4"
                />
              </button>
            </div>
          </div>

          <!-- Remember Me & Forgot Password -->
          <div class="flex justify-between items-center">
            <div class="flex items-center space-x-2">
              <Checkbox
                id="remember"
                :model-value="formData.remember"
                @update:model-value="(value: boolean | 'indeterminate') => formData.remember = value === true"
              />
              <label for="remember" class="text-sm text-muted-foreground">
                {{ $t('auth.login.remember') }}
              </label>
            </div>
            <NuxtLink 
              to="/auth/forgot-password" 
              class="text-sm text-primary hover:underline"
            >
              {{ $t('auth.login.forgot_password') }}
            </NuxtLink>
          </div>

          <!-- Login Button -->
          <Button
            type="submit"
            :disabled="isLoading"
            class="w-full"
          >
            <div v-if="isLoading" class="flex items-center space-x-2">
              <div class="w-4 h-4 rounded-full border-2 border-white animate-spin border-t-transparent" />
              <span>{{ $t('auth.login.login_loading') }}</span>
            </div>
            <span v-else>{{ $t('auth.login.login_button') }}</span>
          </Button>
        </form>

        <!-- Divider -->
        <div class="relative">
          <div class="flex absolute inset-0 items-center">
            <div class="w-full border-t border-border" />
          </div>
          <div class="flex relative justify-center text-xs uppercase">
            <span class="px-2 bg-background text-muted-foreground">{{ $t('auth.login.or_continue') }}</span>
          </div>
        </div>

        <!-- Social Login -->
        <div class="space-y-3">
          <Button
            variant="outline"
            class="w-full"
            @click="loginWithGoogle"
          >
            <Icon name="logos:google-icon" class="mr-2 w-4 h-4" />
            {{ $t('auth.login.google_login') }}
          </Button>
        </div>

        <!-- Register Link -->
        <div class="text-center">
          <p class="text-sm text-muted-foreground">
            {{ $t('auth.login.no_account') }} 
            <NuxtLink 
              to="/auth/register" 
              class="font-medium text-primary hover:underline"
            >
              {{ $t('auth.login.register_link') }}
            </NuxtLink>
          </p>
        </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox/index'
import { toast } from 'vue-sonner'
import { gsap } from 'gsap'
import type { AuthUser } from '@/stores/auth'

interface ApiError {
  data?: {
    message?: string
  }
  message?: string
}

const authStore = useAuthStore()

// Analytics con consentimiento
const { trackAuth } = useAnalytics()

// Estado del formulario
const formData = ref({
  email: '',
  password: '',
  remember: false
})

const isLoading = ref(false)
const showPassword = ref(false)

// Referencias para animaciones
const headerRef = ref()
const formRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  authStore.initialize()
  
  if (import.meta.client) {
    console.log('GSAP mounted on client in login')
    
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

// Manejar login
const handleLogin = async () => {
  if (!formData.value.email || !formData.value.password) {
    toast.error($t('errors.validation'), { dismissible: true })
    return
  }
  
  try {
    isLoading.value = true
    
    // Aquí iría la lógica de autenticación
    const result = await authStore.login({
      email: formData.value.email,
      password: formData.value.password,
      remember: formData.value.remember
    })
    
    // Verificar si el login fue exitoso
    if (result.success) {
      // Track evento de login exitoso
      trackAuth('login_success', {
        event_label: 'email_password',
        value: 1
      })
      
      // Mostrar toast de éxito
      toast.success($t('common.success'), { dismissible: true })
      
      // Redirigir después del login exitoso
      try {
        await navigateTo('/user')
      } catch {
        // Fallback si navigateTo falla
        window.location.href = '/user'
      }
    } else {
      // Mostrar toast de error
      toast.error(result.error || $t('errors.authentication_failed'), { dismissible: true })
    }
    
  } catch (error: unknown) {
    console.error('Error en login:', error)
    
    // Mostrar toast de error específico
    const apiError = error as ApiError
    const errorMessage = apiError?.data?.message || apiError?.message || $t('errors.generic')
    toast.error(errorMessage, { dismissible: true })
  } finally {
    isLoading.value = false
  }
}

// Login con Google
const loginWithGoogle = async () => {
  try {
    isLoading.value = true
    
    const result = await authStore.loginWithGoogle() as { success: boolean; user?: AuthUser; error?: string }
    
    if (result.success) {
      // Track evento de login exitoso con Google
      trackAuth('login_success', {
        event_label: 'google_oauth',
        value: 1
      })
      
      toast.success($t('common.success'), { dismissible: true })
      await navigateTo('/user')
    } else {
      toast.error(result.error || $t('errors.authentication_failed'), { dismissible: true })
    }
  } catch (error: unknown) {
    console.error('Error en login con Google:', error)
    const apiError = error as ApiError
    const errorMessage = apiError?.data?.message || apiError?.message || $t('errors.connection_failed')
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