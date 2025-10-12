<template>
  <div class="mx-auto w-full max-w-md">
    <!-- Header -->
    <div 
      ref="headerRef"
      class="mb-8 text-center"
    >
      <h1 class="mb-4 text-3xl font-bold text-foreground">
        {{ $t('auth.reset_password.title') }}
      </h1>
      <p class="text-muted-foreground">
        {{ $t('auth.reset_password.subtitle') }}
      </p>
    </div>

    <!-- Reset Password Form -->
    <div 
      ref="formRef"
      class="space-y-6"
    >
      <form class="space-y-4" @submit.prevent="handleResetPassword">
        <!-- Password Field -->
        <div class="space-y-2">
          <label for="password" class="block text-sm font-medium text-foreground">
            {{ $t('auth.reset_password.new_password') }}
          </label>
          <div class="relative">
            <Input
              id="password"
              v-model="formData.password"
              :type="showPassword ? 'text' : 'password'"
              :placeholder="$t('auth.reset_password.new_password_placeholder')"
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
            {{ $t('auth.reset_password.confirm_password') }}
          </label>
          <div class="relative">
            <Input
              id="confirmPassword"
              v-model="formData.confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              :placeholder="$t('auth.reset_password.confirm_password_placeholder')"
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

        <!-- Password Requirements -->
        <div class="rounded-lg bg-muted p-4">
          <h4 class="mb-2 text-sm font-medium text-foreground">
            {{ $t('auth.reset_password.requirements_title') }}
          </h4>
          <ul class="space-y-1 text-sm text-muted-foreground">
            <li class="flex items-center space-x-2">
              <Icon 
                :name="passwordLengthValid ? 'lucide:check' : 'lucide:x'" 
                :class="passwordLengthValid ? 'text-green-500' : 'text-red-500'"
                class="w-4 h-4"
              />
              <span>{{ $t('auth.reset_password.requirement_length') }}</span>
            </li>
            <li class="flex items-center space-x-2">
              <Icon 
                :name="passwordMatchValid ? 'lucide:check' : 'lucide:x'" 
                :class="passwordMatchValid ? 'text-green-500' : 'text-red-500'"
                class="w-4 h-4"
              />
              <span>{{ $t('auth.reset_password.requirement_match') }}</span>
            </li>
          </ul>
        </div>

        <!-- Submit Button -->
        <Button
          type="submit"
          :disabled="isLoading || !isFormValid"
          class="w-full"
        >
          <div v-if="isLoading" class="flex items-center space-x-2">
            <div class="w-4 h-4 rounded-full border-2 border-white animate-spin border-t-transparent" />
            <span>{{ $t('auth.reset_password.resetting') }}</span>
          </div>
          <span v-else>{{ $t('auth.reset_password.reset_button') }}</span>
        </Button>
      </form>

      <!-- Back to Login -->
      <div class="text-center">
        <p class="text-sm text-muted-foreground">
          {{ $t('auth.reset_password.remember_password') }} 
          <NuxtLink 
            to="/auth/login" 
            class="font-medium text-primary hover:underline"
          >
            {{ $t('auth.reset_password.login_link') }}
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
  password: '',
  confirmPassword: ''
})

const isLoading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// Referencias para animaciones
const headerRef = ref()
const formRef = ref()

// Computed para validaciones
const passwordLengthValid = computed(() => formData.value.password.length >= 6)
const passwordMatchValid = computed(() => 
  formData.value.password && 
  formData.value.confirmPassword && 
  formData.value.password === formData.value.confirmPassword
)
const isFormValid = computed(() => passwordLengthValid.value && passwordMatchValid.value)

// Obtener token de la URL
const route = useRoute()
const token = route.query.token as string

// Verificar que hay token
if (!token) {
  throw createError({
    statusCode: 400,
    statusMessage: 'Token de reset requerido'
  })
}

// Inicializar GSAP en el cliente
onMounted(() => {
  if (import.meta.client) {
    console.log('GSAP mounted on client in reset-password')
    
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

// Manejar reset de contraseña
const handleResetPassword = async () => {
  if (!formData.value.password || !formData.value.confirmPassword) {
    toast.error($t('errors.validation'), { dismissible: true })
    return
  }
  
  if (formData.value.password !== formData.value.confirmPassword) {
    toast.error($t('errors.password_mismatch'), { dismissible: true })
    return
  }
  
  if (formData.value.password.length < 6) {
    toast.error($t('errors.password_too_short'), { dismissible: true })
    return
  }
  
  try {
    isLoading.value = true
    
    // Llamar al endpoint de reset
    const { data } = await $fetch('/api/auth/password/reset', {
      method: 'POST',
      body: {
        token,
        password: formData.value.password
      }
    })
    
    // Mostrar toast de éxito
    toast.success($t('common.success'), { dismissible: true })
    
    // Redirigir al login después del éxito
    await navigateTo('/auth/login?message=password_reset_success')
    
  } catch (error: unknown) {
    console.error('Error en reset de contraseña:', error)
    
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
