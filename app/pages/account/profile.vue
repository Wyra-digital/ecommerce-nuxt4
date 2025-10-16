<template>
  <div class="container py-6 md:py-0"> 
    <!-- Botón volver en móvil -->
    <div class="flex items-center gap-4 mb-6 md:hidden">
      <Button variant="ghost" size="icon" @click="router.push('/account')">
        <ChevronLeft class="w-4 h-4" />
      </Button>
      <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-title">Mi Perfil</h1>
    </div>

    <!-- Título en desktop -->
    <h1 class="hidden mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground md:block font-title">Mi Perfil</h1>
    <p class="mb-6 text-base sm:text-lg text-muted-foreground leading-relaxed">Gestiona tu información personal</p>

    <!-- Formulario -->
    <form class="space-y-6" @submit.prevent="handleSubmit">
      <div class="grid gap-6 md:grid-cols-2">
        <!-- Nombre -->
        <div class="space-y-2">
          <Label for="name">Nombre completo</Label>
          <Input
            id="name"
            v-model="formData.firstName"
            placeholder="Tu nombre"
          />
        </div>

        <!-- Apellidos -->
        <div class="space-y-2">
          <Label for="lastName">Apellidos</Label>
          <Input
            id="lastName"
            v-model="formData.lastName"
            placeholder="Tus apellidos"
          />
        </div>

        <!-- Email -->
        <div class="space-y-2">
          <Label for="email">Email</Label>
          <Input
            id="email"
            v-model="formData.email"
            type="email"
            placeholder="tu@email.com"
            disabled
          />
        </div>

        <!-- Teléfono -->
        <div class="space-y-2">
          <Label for="phone">Teléfono</Label>
          <Input
            id="phone"
            v-model="formData.phone"
            type="tel"
            placeholder="Tu teléfono"
          />
        </div>

        <!-- Fecha de nacimiento -->
        <div class="space-y-2">
          <Label for="birthDate">Fecha de nacimiento</Label>
          <Input
            id="birthDate"
            v-model="formData.birthDate"
            type="date"
          />
        </div>

        <!-- Género -->
        <div class="space-y-2">
          <Label for="gender">Género</Label>
          <Select v-model="formData.gender">
            <SelectTrigger>
              <SelectValue placeholder="Selecciona tu género" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Masculino</SelectItem>
              <SelectItem value="female">Femenino</SelectItem>
              <SelectItem value="other">Otro</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <!-- Botones -->
      <div class="flex justify-end gap-4">
        <Button type="button" variant="outline" @click="resetForm">
          Cancelar
        </Button>
        <Button type="submit" :disabled="isLoading">
          <Loader2 v-if="isLoading" class="w-4 h-4 mr-2 animate-spin" />
          Guardar cambios
        </Button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChevronLeft, Loader2 } from 'lucide-vue-next'
import { toast } from 'vue-sonner'

const router = useRouter()
const authStore = useAuthStore()
const isLoading = ref(false)

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  birthDate: '',
  gender: ''
})

// Cargar datos iniciales
onMounted(async () => {
  if (authStore.currentUser) {
    formData.value = {
      firstName: authStore.currentUser.firstName || '',
      lastName: authStore.currentUser.lastName || '',
      email: authStore.currentUser.email || '',
      phone: authStore.currentUser.phone || '',
      birthDate: authStore.currentUser.birthDate || '',
      gender: authStore.currentUser.gender || ''
    }
  }
})

// Resetear formulario
function resetForm() {
  if (authStore.currentUser) {
    formData.value = {
      firstName: authStore.currentUser.firstName || '',
      lastName: authStore.currentUser.lastName || '',
      email: authStore.currentUser.email || '',
      phone: authStore.currentUser.phone || '',
      birthDate: authStore.currentUser.birthDate || '',
      gender: authStore.currentUser.gender || ''
    }
  }
}

// Manejar envío del formulario
async function handleSubmit() {
  try {
    isLoading.value = true
    
    // Actualizar el perfil
    await authStore.updateProfile(formData.value)
    
    toast.success('Perfil actualizado', {
      description: 'Tus datos han sido actualizados correctamente'
    })
  } catch (error) {
    console.error('Error al actualizar el perfil:', error)
    toast.error('Error al actualizar', {
      description: 'No se pudieron actualizar tus datos. Inténtalo de nuevo.'
    })
  } finally {
    isLoading.value = false
  }
}
</script> 