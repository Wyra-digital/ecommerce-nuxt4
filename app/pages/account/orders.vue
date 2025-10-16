<template>
  <div class="container py-6 md:py-0">
    <!-- Botón volver en móvil -->
    <div class="flex items-center gap-4 mb-6 md:hidden">
      <Button variant="ghost" size="icon" @click="router.push('/account')">
        <ChevronLeft class="w-4 h-4" />
      </Button>
      <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 font-title">Mis Pedidos</h1>
    </div>

    <!-- Título en desktop -->
    <h1 class="hidden mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground md:block font-title">Mis Pedidos</h1>
    <p class="mb-6 text-base sm:text-lg text-muted-foreground leading-relaxed">Historial de tus compras</p>

    <!-- Estado de carga -->
    <div v-if="isLoading" class="flex items-center justify-center py-8">
      <Loader2 class="w-8 h-8 animate-spin" />
    </div>

    <!-- Lista de pedidos -->
    <div v-else-if="orders.length > 0" class="space-y-4">
      <Card v-for="order in orders" :key="order._id">
        <CardHeader>
          <div class="flex items-center justify-between">
            <div>
              <CardTitle>Pedido #{{ order.orderNumber }}</CardTitle>
              <CardDescription>
                {{ formatDate(order.orderAt) }}
              </CardDescription>
            </div>
            <Badge :variant="getStatusVariant(order.status)">
              {{ getStatusText(order.status) }}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div class="space-y-4">
            <!-- Items del pedido -->
            <div v-for="(item, index) in order.items" :key="index" class="flex items-center justify-between">
              <div>
                <p class="font-medium">{{ item.name }}</p>
                <p class="text-sm text-muted-foreground">Cantidad: {{ item.quantity }}</p>
              </div>
              <p class="font-medium">{{ formatPrice(item.price) }}</p>
            </div>

            <!-- Total -->
            <Separator />
            <div class="flex items-center justify-between">
              <p class="font-medium">Total</p>
              <p class="font-bold">{{ formatPrice(order.totals.total) }}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Sin pedidos -->
    <div v-else class="py-8 text-center">
      <p class="text-lg text-muted-foreground">No tienes pedidos todavía</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useEcommerceStore } from '@/stores/modules/ecommerce'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ChevronLeft, Loader2 } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const ecommerceStore = useEcommerceStore()

const isLoading = ref(false)
const orders = ref([])

// Cargar pedidos
async function loadOrders() {
  if (!authStore.currentUser?._id) return
  
  isLoading.value = true
  try {
    orders.value = await ecommerceStore.fetchClientOrders(authStore.currentUser._id)
  } finally {
    isLoading.value = false
  }
}

// Formatear fecha
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Formatear precio
function formatPrice(price) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

// Obtener variante del estado
function getStatusVariant(status) {
  const variants = {
    pending: 'warning',
    processing: 'info',
    completed: 'success',
    cancelled: 'destructive'
  }
  return variants[status] || 'default'
}

// Obtener texto del estado
function getStatusText(status) {
  const texts = {
    pending: 'Pendiente',
    processing: 'En proceso',
    completed: 'Completado',
    cancelled: 'Cancelado'
  }
  return texts[status] || status
}

onMounted(loadOrders)
</script>
