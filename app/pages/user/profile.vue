<template>
  <div class="overflow-x-hidden py-10 min-h-screen lg:py-20 bg-background">
    <div class="container max-w-4xl">
      <!-- Header -->
      <div class="mb-12 text-center">
        <div 
          ref="headerBadgeRef"
          class="inline-flex items-center px-4 py-2 mb-6 space-x-2 text-sm font-medium rounded-full bg-primary/10 text-primary"
        >
          <Icon name="lucide:user" class="w-4 h-4" />
          <span>{{ $t('user.profile.badge') }}</span>
        </div>
        <h1 
          ref="headerTitleRef"
          class="mb-6 text-4xl font-bold text-foreground"
        >
          {{ $t('user.profile.title') }}
        </h1>
        <p 
          ref="headerSubtitleRef"
          class="text-xl text-muted-foreground"
        >
          {{ $t('user.profile.subtitle') }}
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
          <span>{{ $t('user.profile.back_dashboard') }}</span>
        </Button>
        
        <div class="flex items-center space-x-2">
          <Button
            variant="outline"
            @click="changePassword"
          >
            <Icon name="lucide:key" class="w-4 h-4 mr-2" />
            {{ $t('user.profile.change_password') }}
          </Button>
          <Button
            :disabled="isLoading"
            @click="saveProfile"
          >
            <div v-if="isLoading" class="flex items-center space-x-2">
              <div class="w-4 h-4 rounded-full border-2 border-white animate-spin border-t-transparent" />
              <span>{{ $t('user.profile.saving') }}</span>
            </div>
            <span v-else>{{ $t('user.profile.save_changes') }}</span>
          </Button>
        </div>
      </div>

      <div class="grid gap-8 lg:grid-cols-3">
        <!-- Formulario principal -->
        <div 
          ref="formRef"
          class="lg:col-span-2 space-y-6"
        >
          <!-- Información personal -->
          <Card 
            ref="personalInfoCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('user.profile.personal_info') }}</CardTitle>
              <p class="text-sm text-muted-foreground">
                {{ $t('user.profile.personal_info_subtitle') }}
              </p>
            </CardHeader>
            <CardContent class="space-y-4">
              <div>
                <label for="name" class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('user.profile.name') }}
                </label>
                <Input
                  id="name"
                  v-model="formData.name"
                  :placeholder="$t('user.profile.name')"
                  class="w-full"
                />
              </div>
              
              <div>
                <label for="email" class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('user.profile.email') }}
                </label>
                <Input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  :placeholder="$t('user.profile.email')"
                  class="w-full"
                />
              </div>
              
              <div>
                <label for="phone" class="block text-sm font-medium text-foreground mb-2">
                  {{ $t('user.profile.phone') }}
                </label>
                <Input
                  id="phone"
                  v-model="formData.phone"
                  type="tel"
                  :placeholder="$t('user.profile.phone')"
                  class="w-full"
                />
              </div>
            </CardContent>
          </Card>


          <!-- Notificaciones por email -->
          <Card 
            ref="notificationsCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('user.profile.email_notifications') }}</CardTitle>
              <p class="text-sm text-muted-foreground">
                {{ $t('user.profile.email_notifications_subtitle') }}
              </p>
            </CardHeader>
            <CardContent class="space-y-6">
              <!-- Notificaciones de QR -->
              <div class="flex items-center justify-between">
                <div>
                  <label class="text-sm font-medium text-foreground">
                    {{ $t('user.profile.qr_alerts') }}
                  </label>
                  <p class="text-xs text-muted-foreground">
                    {{ $t('user.profile.qr_alerts_desc') }}
                  </p>
                </div>
                <div class="flex items-center space-x-3">
                  <Switch
                    id="qrAlerts"
                    :model-value="formData.qrAlerts"
                    @update:model-value="(value) => formData.qrAlerts = value"
                  />
                  <label for="qrAlerts" class="text-sm font-medium">
                    {{ formData.qrAlerts ? $t('common.enabled') : $t('common.disabled') }}
                  </label>
                </div>
              </div>
              
              <!-- Separador -->
              <div class="border-t border-border" />
              
              <!-- Comunicaciones promocionales -->
              <div class="flex items-center justify-between">
                <div>
                  <label class="text-sm font-medium text-foreground">
                    {{ $t('user.profile.marketing_notifications') }}
                  </label>
                  <p class="text-xs text-muted-foreground">
                    {{ $t('user.profile.marketing_notifications_desc') }}
                  </p>
                </div>
                <div class="flex items-center space-x-3">
                  <Switch
                    id="promotional"
                    :model-value="formData.promotional"
                    @update:model-value="(value) => formData.promotional = value"
                  />
                  <label for="promotional" class="text-sm font-medium">
                    {{ formData.promotional ? $t('common.enabled') : $t('common.disabled') }}
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <!-- Sidebar -->
        <div 
          ref="sidebarRef"
          class="space-y-6"
        >
          <!-- Avatar y info básica -->
          <Card 
            ref="avatarCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('user.profile.avatar') }}</CardTitle>
            </CardHeader>
            <CardContent class="text-center space-y-4">
              <div class="flex justify-center">
                <div class="relative w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                  <img 
                    v-if="userData.avatar"
                    :src="userData.avatar" 
                    :alt="$t('user.profile.avatar')"
                    class="w-full h-full object-cover"
                  >
                  <Icon v-else name="lucide:user" class="w-12 h-12 text-primary" />
                  
                  <!-- Indicador de carga -->
                  <div 
                    v-if="isUploadingAvatar"
                    class="absolute inset-0 bg-black/50 flex items-center justify-center"
                  >
                    <div class="w-6 h-6 rounded-full border-2 border-white animate-spin border-t-transparent" />
                  </div>
                </div>
              </div>
              
              <div class="space-y-2">
                <input
                  ref="avatarInputRef"
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="handleAvatarUpload"
                >
                
                <Button 
                  variant="outline"
                  class="w-full"
                  :disabled="isUploadingAvatar"
                  @click="triggerAvatarUpload"
                >
                  <Icon name="lucide:camera" class="w-4 h-4 mr-2" />
                  {{ isUploadingAvatar ? $t('user.profile.uploading') : $t('user.profile.change_photo') }}
                </Button>
                
                <Button 
                  v-if="userData.avatar"
                  variant="ghost"
                  size="sm"
                  class="w-full text-red-600 hover:text-red-700"
                  @click="removeAvatar"
                >
                  <Icon name="lucide:trash-2" class="w-4 h-4 mr-2" />
                  {{ $t('user.profile.remove_avatar') }}
                </Button>
              </div>
            </CardContent>
          </Card>

          <!-- Información de cuenta -->
          <Card 
            ref="accountCardRef"
          >
            <CardHeader>
              <CardTitle>{{ $t('user.profile.account_info') }}</CardTitle>
            </CardHeader>
            <CardContent class="space-y-3">
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('user.profile.member_since') }}:</span>
                <span class="text-sm font-medium">{{ formatDate(userData?.createdAt || '') }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('user.profile.qr_codes') }}:</span>
                <span class="text-sm font-medium">{{ userData?.totalQRs || 0 }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('user.profile.total_visits') }}:</span>
                <span class="text-sm font-medium">{{ userData?.totalVisits || 0 }}</span>
              </div>
              
              <div class="flex justify-between">
                <span class="text-sm text-muted-foreground">{{ $t('user.profile.status') }}:</span>
                <span class="text-sm text-green-500">{{ $t('user.profile.active') }}</span>
              </div>
            </CardContent>
          </Card>

          <!-- Eliminar cuenta -->
          <Card 
            ref="dangerCardRef"
            class="border-red-200"
          >
            <CardHeader>
              <CardTitle class="text-red-600">{{ $t('user.profile.delete_account') }}</CardTitle>
            </CardHeader>
            <CardContent>
              <p class="text-sm text-muted-foreground mb-4">
                {{ $t('user.profile.delete_account_desc') }}
              </p>
              <AlertDialog @update:open="handleDeleteDialogOpen">
                <AlertDialogTrigger as-child>
                  <Button 
                    variant="outline"
                    size="sm"
                    class="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Icon name="lucide:trash-2" class="w-4 h-4 mr-2" />
                    {{ $t('user.profile.delete_account') }}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>{{ $t('user.profile.delete_confirm_title') }}</AlertDialogTitle>
                    <AlertDialogDescription>
                      {{ $t('user.profile.delete_confirm_desc') }}
                      {{ $t('user.profile.delete_confirm_desc2') }}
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
                        :placeholder="$t('user.profile.enter_password')"
                        class="w-full"
                      />
                      <p class="text-xs text-muted-foreground mt-1">
                        {{ $t('user.profile.verify_identity') }}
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
                      @click="confirmDeleteAccount"
                    >
                      {{ $t('user.profile.delete_account') }}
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
import { CSSPlugin } from 'gsap/CSSPlugin'

// Store de autenticación
const authStore = useAuthStore()

// Tipos para las respuestas de la API
// Interfaces eliminadas - ya no se usan con subida directa

interface UpdateAvatarResponse {
  success: boolean
  user: {
    id: string
    name: string
    email: string
    avatar: string
  }
}

// Estado del componente
const isLoading = ref(false)
const isUploadingAvatar = ref(false)

// Estado para eliminación de cuenta
const deletePassword = ref('')
const needsPasswordForDeletion = ref(false)
const isGoogleUserWithoutPassword = ref(false)
const avatarInputRef = ref()
const userData = ref({
  name: authStore.user?.name || 'Usuario',
  email: authStore.user?.email || '',
  phone: '',
  avatar: authStore.user?.avatar || '',
  createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  totalQRs: 12,
  totalVisits: 245
})

// Datos del formulario
const formData = ref({
  name: '',
  email: '',
  phone: '',
  qrAlerts: true,
  promotional: false
})

// Referencias para animaciones
const headerBadgeRef = ref()
const headerTitleRef = ref()
const headerSubtitleRef = ref()
const controlsRef = ref()
const formRef = ref()
const personalInfoCardRef = ref()
const notificationsCardRef = ref()
const sidebarRef = ref()
const avatarCardRef = ref()
const accountCardRef = ref()
const dangerCardRef = ref()

// Inicializar GSAP en el cliente
onMounted(() => {
  // Inicializar authStore primero
  authStore.initialize()
  
  if (import.meta.client && typeof gsap !== 'undefined') {
    console.log('GSAP mounted on client in profile')
    
    // Registrar el plugin CSS para propiedades como opacity, y, scale
    gsap.registerPlugin(CSSPlugin)
    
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
    if (personalInfoCardRef.value) {
      gsap.fromTo(personalInfoCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.4 }
      )
    }
    
    if (notificationsCardRef.value) {
      gsap.fromTo(notificationsCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.6 }
      )
    }
    
    if (avatarCardRef.value) {
      gsap.fromTo(avatarCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 1.8 }
      )
    }
    
    if (accountCardRef.value) {
      gsap.fromTo(accountCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 2.0 }
      )
    }
    
    if (dangerCardRef.value) {
      gsap.fromTo(dangerCardRef.value,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, delay: 2.2 }
      )
    }
  }
  
  // Cargar datos del usuario
  loadUserData()
})

// Cargar datos del usuario
const loadUserData = async () => {
  try {
    // Cargar datos desde el authStore
    if (authStore.user) {
      userData.value = {
        name: authStore.user.name || 'Usuario',
        email: authStore.user.email || '',
        phone: '',
        avatar: authStore.user.avatar || '',
        createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
        totalQRs: 12,
        totalVisits: 245
      }
      
      // Llenar formulario con datos del usuario
      formData.value = {
        name: userData.value.name,
        email: userData.value.email,
        phone: userData.value.phone,
        qrAlerts: true,
        promotional: false
      }
      
      console.log('Datos de usuario cargados:', { 
        name: userData.value.name, 
        email: userData.value.email,
        hasAvatar: !!userData.value.avatar,
        avatar: userData.value.avatar 
      })
    }
  } catch (error) {
    console.error('Error cargando datos del usuario:', error)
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

// Guardar perfil
const saveProfile = async () => {
  try {
    isLoading.value = true
    
    // Aquí iría la llamada a la API para actualizar el perfil
    console.log('Guardando perfil:', formData.value)
    
    // Simular guardado
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Perfil guardado exitosamente')
    
  } catch (error) {
    console.error('Error guardando perfil:', error)
  } finally {
    isLoading.value = false
  }
}

// Volver atrás
const goBack = () => {
  navigateTo('/user')
}

// Cambiar contraseña
const changePassword = () => {
  navigateTo('/auth/forgot-password')
}

// Trigger avatar upload
const triggerAvatarUpload = () => {
  avatarInputRef.value?.click()
}

// Handle avatar upload - Subida directa a ImageKit
const handleAvatarUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  
  if (!file) return
  
  // Validar tipo de archivo
  if (!file.type.startsWith('image/')) {
    console.error('Por favor selecciona una imagen válida')
    return
  }
  
  // Validar tamaño (máximo 5MB)
  if (file.size > 5 * 1024 * 1024) {
    console.error('La imagen es demasiado grande. Máximo 5MB')
    return
  }
  
  try {
    isUploadingAvatar.value = true
    
    // Importar ImageKit SDK dinámicamente
    const ImageKit = (await import('imagekit-javascript')).default
    
    // Obtener parámetros de autenticación del servidor
    const authParams = await $fetch('/api/imagekit/auth')
    
    const config = useRuntimeConfig()
    const imagekit = new ImageKit({
      publicKey: config.public.imagekitPublicKey,
      urlEndpoint: config.public.imagekitUrlEndpoint
    })
    
    // Usar el userId como nombre del archivo para que sea único
    // MongoDB usa _id, pero algunos sistemas usan id
    const userId = authStore.user?.id || (authStore.user && '_id' in authStore.user ? (authStore.user as { _id: string })._id : undefined)
    
    if (!userId) {
      console.error('No se encontró el ID del usuario')
      console.error('authStore.user:', authStore.user)
      console.error('authStore.token:', authStore.token ? 'existe' : 'no existe')
      return
    }
    
    console.log('Usuario ID encontrado:', userId)
    
    const fileExtension = file.name.split('.').pop() || 'png'
    const uniqueFileName = `${userId}.${fileExtension}`
    console.log('Subiendo archivo con nombre:', uniqueFileName)
    
    // Subir directamente a ImageKit
    const uploadResponse = await imagekit.upload({
      file: file,
      fileName: uniqueFileName,
      folder: '/ulink/avatars',
      useUniqueFileName: false,
      ...authParams
    })
    
    if (uploadResponse.url) {
      // Actualizar avatar en la base de datos
      // Obtener el token desde el store
      const tokenCookie = authStore.token
      
      if (!tokenCookie) {
        console.error('No se encontró el token de autenticación')
        return
      }
      
      const updateResponse = await $fetch<UpdateAvatarResponse>('/api/user/avatar', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${tokenCookie}`
        },
        body: {
          avatar: uploadResponse.url
        }
      })
      
      if (updateResponse.success) {
        // Agregar timestamp para evitar caché
        const avatarUrlWithTimestamp = `${uploadResponse.url}?t=${Date.now()}`
        
        // Actualizar avatar en los datos del usuario local
        userData.value.avatar = avatarUrlWithTimestamp
        // Actualizar avatar en el authStore para que se refleje en el header
        authStore.updateAvatar(avatarUrlWithTimestamp)
        console.log('Avatar actualizado:', avatarUrlWithTimestamp)
      }
    }
    
  } catch (error) {
    console.error('Error subiendo avatar:', error)
  } finally {
    isUploadingAvatar.value = false
    // Limpiar input
    target.value = ''
  }
}

// Eliminar avatar
const removeAvatar = async () => {
  try {
    // Obtener el token desde el store
    const tokenCookie = authStore.token
    
    if (!tokenCookie) {
      console.error('No se encontró el token de autenticación')
      return
    }
    
    // Actualizar avatar en la base de datos
    const updateResponse = await $fetch<UpdateAvatarResponse>('/api/user/avatar', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${tokenCookie}`
      },
      body: {
        avatar: ''
      }
    })
    
    if (updateResponse.success) {
      // Actualizar avatar en los datos del usuario local
      userData.value.avatar = ''
      // Actualizar avatar en el authStore para que se refleje en el header
      authStore.updateAvatar('')
      console.log('Avatar eliminado')
    }
  } catch (error) {
    console.error('Error eliminando avatar:', error)
  }
}

// Manejar apertura del diálogo de eliminación
const handleDeleteDialogOpen = (isOpen: boolean) => {
  if (isOpen) {
    // Cuando se abre el diálogo, verificar requisitos de contraseña
    checkPasswordRequirement()
  } else {
    // Cuando se cierra, limpiar el campo de contraseña
    deletePassword.value = ''
  }
}

// Confirmar eliminación de cuenta
// Verificar si el usuario necesita contraseña para eliminar cuenta
const checkPasswordRequirement = async () => {
  try {
    // Verificar si el usuario tiene contraseña consultando la API
    const tokenCookie = authStore.token
    
    if (!tokenCookie) {
      console.error('No se encontró el token de autenticación')
      return
    }

    // Consultar el estado de la cuenta
    const response = await $fetch<{hasPassword: boolean, authProvider?: string}>('/api/user/account-status', {
      headers: {
        'Authorization': `Bearer ${tokenCookie}`
      }
    })

    const hasPassword = response.hasPassword
    const isOAuthUser = response.authProvider === 'google' || response.authProvider === 'github'
    
    console.log('Estado de cuenta:', {
      hasPassword,
      authProvider: response.authProvider,
      isOAuthUser
    })
    
    if (isOAuthUser && !hasPassword) {
      isGoogleUserWithoutPassword.value = true
      needsPasswordForDeletion.value = false
      console.log('→ Usuario OAuth sin contraseña - mostrar mensaje para crear contraseña')
    } else if (hasPassword) {
      needsPasswordForDeletion.value = true
      isGoogleUserWithoutPassword.value = false
      console.log('→ Usuario con contraseña - mostrar campo de contraseña')
    } else {
      // Usuario sin contraseña y sin OAuth (caso raro, pero por seguridad pedimos contraseña)
      needsPasswordForDeletion.value = false
      isGoogleUserWithoutPassword.value = false
      console.log('→ Caso raro - no requiere contraseña')
    }
  } catch (error) {
    console.error('Error verificando estado de cuenta:', error)
    // Por defecto, pedir contraseña por seguridad
    needsPasswordForDeletion.value = true
    isGoogleUserWithoutPassword.value = false
  }
}

// Ir a establecer contraseña
const goToSetPassword = () => {
  navigateTo('/auth/forgot-password')
}

const confirmDeleteAccount = async () => {
  try {
    isLoading.value = true
    
    // Preparar datos para la API
    const deleteData: { password?: string } = {}
    if (needsPasswordForDeletion.value && deletePassword.value) {
      deleteData.password = deletePassword.value
    }
    
    // Obtener token
    const tokenCookie = authStore.token
    
    if (!tokenCookie) {
      console.error('No se encontró el token de autenticación')
      alert('Sesión expirada. Por favor, inicia sesión de nuevo.')
      return
    }
    
    // Llamar a la API para eliminar la cuenta
    const response = await $fetch<{success: boolean, message: string}>('/api/user/delete', {
      method: 'POST',
      body: deleteData,
      headers: {
        'Authorization': `Bearer ${tokenCookie}`
      }
    })
    
    if (response.success) {
      // Cerrar sesión y limpiar datos
      await authStore.logout()
    }
    
  } catch (error: unknown) {
    console.error('Error eliminando cuenta:', error)
    
    // Mostrar error específico
    const errorObj = error as { statusCode?: number, data?: { message?: string } }
    if (errorObj.statusCode === 401) {
      alert($t('user.profile.incorrect_password'))
    } else if (errorObj.statusCode === 400) {
      alert($t('user.profile.password_required'))
    } else {
      const errorMessage = errorObj.data?.message || $t('user.profile.delete_error')
      alert(errorMessage)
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
