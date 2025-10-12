<template>
  <header class="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="container flex justify-between items-center max-w-screen-2xl h-14">
      <!-- Left side: Logo -->
      <div class="flex items-center">
        <NuxtLink to="/" class="text-xl font-bold text-primary">
          Ulink.id
        </NuxtLink>
      </div>

      <!-- Right side: Auth button + Language selector -->
      <div class="flex items-center space-x-3">

                
        <!-- Language selector -->
        <Select v-model="currentLocale" @update:model-value="changeLocale">
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="es">🇪🇸 ES</SelectItem>
            <SelectItem value="en">🇺🇸 EN</SelectItem>
          </SelectContent>
        </Select>
        
        <!-- Auth button - changes based on login status -->
        <ClientOnly>
          <NuxtLink v-if="!authStore.isAuthenticated" to="/auth/login">
            <Button size="sm">
              Iniciar sesión
            </Button>
          </NuxtLink>
          
          <!-- User dropdown menu -->
          <DropdownMenu v-else>
          <DropdownMenuTrigger as-child>
            <Button variant="ghost" size="sm" class="flex items-center space-x-2">
              <div class="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                <img 
                  v-if="authStore.user?.avatar" 
                  :src="authStore.user.avatar" 
                  :alt="authStore.userName || 'Usuario'"
                  class="w-full h-full object-cover"
                >
                <Icon v-else name="lucide:user" class="w-3 h-3 text-primary" />
              </div>
              <span>{{ authStore.userName || 'Usuario' }}</span>
              <Icon name="lucide:chevron-down" class="w-3 h-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-56">
            <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="navigateTo('/user')">
              <Icon name="lucide:home" class="w-4 h-4 mr-2" />
              Dashboard
            </DropdownMenuItem>
            <DropdownMenuItem @click="navigateTo('/user/profile')">
              <Icon name="lucide:user" class="w-4 h-4 mr-2" />
              Mi Perfil
            </DropdownMenuItem>
            <DropdownMenuItem @click="navigateTo('/')">
              <Icon name="lucide:plus" class="w-4 h-4 mr-2" />
              Crear QR
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="logout">
              <Icon name="lucide:log-out" class="w-4 h-4 mr-2" />
              Cerrar Sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <template #fallback>
          <div class="h-9 w-20" />
        </template>
        </ClientOnly>

      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
// Importaciones de componentes shadcn-vue
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import type { AcceptableValue } from 'reka-ui'

// Definir nombre del componente
defineOptions({
  name: 'AppHeader'
})

// Store de autenticación
const authStore = useAuthStore()

// Inicializar el store en el cliente
onMounted(() => {
  authStore.initialize()
})

// I18n composable
const { locale, setLocale } = useI18n()
const currentLocale = ref(locale.value)

const changeLocale = (newLocale: AcceptableValue) => {
  if (typeof newLocale === 'string' && (newLocale === 'es' || newLocale === 'en')) {
    setLocale(newLocale)
  }
}

// Función para cerrar sesión
const logout = async () => {
  try {
    await authStore.logout()
    await navigateTo('/')
  } catch (error) {
    console.error('Error cerrando sesión:', error)
  }
}
</script>
