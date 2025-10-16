<template>
  <div class="container py-6 md:py-0">
    <!-- Botón volver en móvil -->
    <div class="flex items-center gap-4 mb-6 md:hidden">
      <Button variant="ghost" size="icon" @click="router.push('/account')">
        <ChevronLeft class="w-4 h-4" />
      </Button>
      <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-title">Mis Reservas</h1>
    </div>

    <!-- Título en desktop -->
    <h1 class="hidden mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground md:block font-title">Mis Reservas</h1>
    <p class="mb-6 text-base sm:text-lg text-muted-foreground leading-relaxed">Gestiona tus citas y reservas</p>

    <!-- Estado de carga -->
    <div v-if="isLoading" class="flex items-center justify-center py-8">
      <Loader2 class="w-8 h-8 animate-spin" />
    </div>

    <!-- Lista de reservas -->
    <div v-else-if="appointments.length > 0" class="space-y-4">
      <Card v-for="appointment in appointments" :key="appointment._id">
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>{{ appointment.service.name }}</CardTitle>
              <CardDescription>
                {{ appointment.displayDate }} - {{ appointment.startTime }}
              </CardDescription>
            </div>
            <Badge :variant="getStatusVariant(appointment.status)">
              {{ getStatusText(appointment.status) }}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <!-- Detalles de la reserva -->
            <div class="grid gap-4 md:grid-cols-2">
              <!-- Profesional -->
              <div v-if="appointment.professional" class="flex items-center gap-3">
                <Avatar v-if="appointment.professional.image">
                  <AvatarImage :src="appointment.professional.image" />
                  <AvatarFallback>{{ getInitials(appointment.professional.name) }}</AvatarFallback>
                </Avatar>
                <div>
                  <p class="text-sm text-muted-foreground">Profesional</p>
                  <p class="font-medium">{{ appointment.professional.name }}</p>
                </div>
              </div>

              <!-- Ubicación -->
              <div v-if="appointment.location" class="flex items-center gap-3">
                <MapPin class="p-2 rounded-full w-9 h-9 text-primary bg-primary/10" />
                <div>
                  <p class="text-sm text-muted-foreground">Ubicación</p>
                  <p class="font-medium">{{ appointment.location.name }}</p>
                  <p v-if="appointment.location.address" class="text-sm text-muted-foreground">
                    {{ appointment.location.address }}
                  </p>
                </div>
              </div>
            </div>

            <!-- Duración y precio -->
            <Separator />
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <Clock class="w-4 h-4 text-muted-foreground" />
                <span class="text-muted-foreground">{{ formatDuration(appointment.service.duration) }}</span>
              </div>
              <p class="font-bold">{{ formatPrice(appointment.service.price) }}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Sin reservas -->
    <div v-else class="py-8 text-center">
      <p class="text-lg text-muted-foreground">No tienes reservas todavía</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useBeautyStore } from '@/stores/modules/beauty'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { ChevronLeft, Loader2, MapPin, Clock } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const beautyStore = useBeautyStore()

const isLoading = ref(false)
const appointments = ref([])

// Cargar reservas
async function loadAppointments() {
  if (!authStore.currentUser?._id) return
  
  isLoading.value = true
  try {
    appointments.value = await beautyStore.fetchClientAppointments(authStore.currentUser._id)
  } finally {
    isLoading.value = false
  }
}

// Formatear duración
function formatDuration(minutes) {
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return `${hours}h${remainingMinutes > 0 ? ` ${remainingMinutes}min` : ''}`
  }
  return `${minutes}min`
}

// Formatear precio
function formatPrice(price) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

// Obtener iniciales
function getInitials(name) {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
}

// Obtener variante del estado
function getStatusVariant(status) {
  const variants = {
    pending: 'warning',
    confirmed: 'success',
    cancelled: 'destructive',
    completed: 'default'
  }
  return variants[status] || 'default'
}

// Obtener texto del estado
function getStatusText(status) {
  const texts = {
    pending: 'Pendiente',
    confirmed: 'Confirmada',
    cancelled: 'Cancelada',
    completed: 'Completada'
  }
  return texts[status] || status
}

onMounted(loadAppointments)
</script>
