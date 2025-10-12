<template>
  <div class="mx-auto w-full max-w-md">
    <!-- Header -->
    <div 
      ref="headerRef"
      class="mb-8 text-center"
    >
      <h1 class="mb-4 text-3xl font-bold text-foreground">
        {{ $t('auth.register.title') }}
      </h1>
      <p class="text-muted-foreground">
        {{ $t('auth.register.subtitle') }}
      </p>
    </div>

    <!-- Register Form -->
    <div 
      ref="formRef"
      class="space-y-6"
    >
      <form class="space-y-4" @submit.prevent="handleRegister">
          <!-- Name Field -->
          <div class="space-y-2">
            <label for="name" class="block text-sm font-medium text-foreground">
              {{ $t('auth.register.name') }}
            </label>
            <Input
              id="name"
              v-model="formData.name"
              type="text"
              :placeholder="$t('auth.register.name')"
              required
              class="w-full"
            />
          </div>

          <!-- Email Field -->
          <div class="space-y-2">
            <label for="email" class="block text-sm font-medium text-foreground">
              {{ $t('auth.register.email') }}
            </label>
            <Input
              id="email"
              v-model="formData.email"
              type="email"
              :placeholder="$t('auth.register.email')"
              required
              class="w-full"
            />
          </div>

          <!-- Password Field -->
          <div class="space-y-2">
            <label for="password" class="block text-sm font-medium text-foreground">
              {{ $t('auth.register.password') }}
            </label>
            <div class="relative">
              <Input
                id="password"
                v-model="formData.password"
                :type="showPassword ? 'text' : 'password'"
                :placeholder="$t('auth.register.password_placeholder')"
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

          <!-- Confirm Password Field -->
          <div class="space-y-2">
            <label for="confirmPassword" class="block text-sm font-medium text-foreground">
              {{ $t('auth.register.confirm_password') }}
            </label>
            <div class="relative">
              <Input
                id="confirmPassword"
                v-model="formData.confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                :placeholder="$t('auth.register.password_placeholder')"
                required
                class="w-full pr-10"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                @click="showConfirmPassword = !showConfirmPassword"
              >
                <Icon 
                  :name="showConfirmPassword ? 'lucide:eye-off' : 'lucide:eye'" 
                  class="w-4 h-4"
                />
              </button>
            </div>
          </div>

          <!-- Terms and Conditions -->
          <div class="flex items-start space-x-2">
            <Checkbox
              id="terms"
              :model-value="formData.acceptTerms"
              required
              @update:model-value="(value: boolean | 'indeterminate') => formData.acceptTerms = value === true"
            />
            <label for="terms" class="text-sm text-muted-foreground">
              {{ $t('auth.register.accept_terms') }}
              <NuxtLink to="/legal/terms" class="text-primary hover:underline">
                {{ $t('common.terms_and_conditions') }}
              </NuxtLink>
              y la 
              <NuxtLink to="/legal/privacy" class="text-primary hover:underline">
                {{ $t('common.privacy_policy') }}
              </NuxtLink>
            </label>
          </div>

          <!-- Promotional Emails -->
          <div class="flex items-start space-x-2">
            <Checkbox
              id="promotional"
              :model-value="formData.promotional"
              @update:model-value="(value: boolean | 'indeterminate') => formData.promotional = value === true"
            />
            <label for="promotional" class="text-sm text-muted-foreground">
              {{ $t('auth.register.promotional') }}
            </label>
          </div>

          <!-- Register Button -->
          <Button
            type="submit"
            :disabled="isLoading"
            class="w-full"
          >
            <div v-if="isLoading" class="flex items-center space-x-2">
              <div class="w-4 h-4 rounded-full border-2 border-white animate-spin border-t-transparent" />
              <span>{{ $t('auth.register.register_loading') }}</span>
            </div>
            <span v-else>{{ $t('auth.register.register_button') }}</span>
          </Button>
        </form>

        <!-- Divider -->
        <div class="relative">
          <div class="flex absolute inset-0 items-center">
            <div class="w-full border-t border-border" />
          </div>
          <div class="flex relative justify-center text-xs uppercase">
            <span class="px-2 bg-background text-muted-foreground">{{ $t('auth.register.or_register') }}</span>
          </div>
        </div>

        <!-- Social Register -->
        <div class="space-y-3">
          <Button
            variant="outline"
            class="w-full"
            @click="registerWithGoogle"
          >
            <Icon name="logos:google-icon" class="mr-2 w-4 h-4" />
            {{ $t('auth.register.google_register') }}
          </Button>
        </div>

        <!-- Login Link -->
        <div class="text-center">
          <p class="text-sm text-muted-foreground">
            {{ $t('auth.register.has_account') }} 
            <NuxtLink 
              to="/auth/login" 
              class="font-medium text-primary hover:underline"
            >
              {{ $t('auth.register.login_link') }}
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
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  acceptTerms: false,
  promotional: false
})

const isLoading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Referencias para animaciones
const headerRef = ref()
const formRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  if (import.meta.client) {
    console.log('GSAP mounted on client in register')
    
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

// Manejar registro
const handleRegister = async () => {
  if (!formData.value.name || !formData.value.email || !formData.value.password) {
    toast.error($t('errors.validation'), { dismissible: true })
    return
  }
  
  if (formData.value.password !== formData.value.confirmPassword) {
    toast.error($t('errors.password_mismatch'), { dismissible: true })
    return
  }
  
  if (!formData.value.acceptTerms) {
    toast.error($t('errors.validation'), { dismissible: true })
    return
  }
  
  try {
    isLoading.value = true
    
    // Aquí iría la lógica de registro
    const result = await authStore.register({
      name: formData.value.name,
      email: formData.value.email,
      password: formData.value.password,
      promotional: formData.value.promotional
    })
    
    // Verificar si el registro fue exitoso
    if (result.success) {
      // Track evento de registro exitoso
      trackAuth('register_success', {
        event_label: 'email_password',
        value: 1
      })
      
      // Mostrar toast de éxito
      toast.success($t('common.success'), { dismissible: true })
      
      // Redirigir después del registro exitoso
      try {
        await navigateTo('/user')
      } catch {
        // Fallback si navigateTo falla
        window.location.href = '/user'
      }
    } else {
      // Mostrar toast de error
      toast.error(result.error || $t('errors.create_failed'), { dismissible: true })
    }
    
  } catch (error: unknown) {
    console.error('Error en registro:', error)
    
    // Mostrar toast de error específico
    const apiError = error as ApiError
    const errorMessage = apiError?.data?.message || apiError?.message || $t('errors.create_failed')
    toast.error(errorMessage, { dismissible: true })
  } finally {
    isLoading.value = false
  }
}

// Registro con Google
const registerWithGoogle = async () => {
  try {
    isLoading.value = true
    
    const result = await authStore.registerWithGoogle() as { success: boolean; user?: AuthUser; error?: string }
    
    if (result.success) {
      // Track evento de registro exitoso con Google
      trackAuth('register_success', {
        event_label: 'google_oauth',
        value: 1
      })
      
      toast.success($t('common.success'), { dismissible: true })
      await navigateTo('/user')
    } else {
      toast.error(result.error || $t('errors.authentication_failed'), { dismissible: true })
    }
  } catch (error: unknown) {
    console.error('Error en registro con Google:', error)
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