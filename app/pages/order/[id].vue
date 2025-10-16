<template>
  <div class="container py-12 mx-auto">
    <!-- Estado de carga -->
    <div v-if="isLoading" class="flex items-center justify-center min-h-[50vh]">
      <Icon name="svg-spinners:ring-resize" class="w-8 h-8 animate-spin" />
    </div>

    <!-- Error -->
    <EmptyState 
      v-else-if="error"
      :title="error"
      description="No se pudo cargar el pedido"
      :action="{ label: 'Volver a la tienda', href: '/' }"
    />

    <!-- Contenido del pedido -->
    <div v-else-if="order" class="grid gap-8 lg:grid-cols-12">
      <!-- Información principal (col-span-8) -->
      <div class="space-y-6 lg:col-span-8">
        <!-- Navegación -->
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/account/orders">Mis pedidos</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Pedido #{{ order.orderNumber }}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <!-- Estado del pedido -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <div
:class="[
                'size-10 rounded-full flex items-center justify-center',
                order.status === 'pending' ? 'bg-blue-500/10' :
                order.status === 'preparing' ? 'bg-orange-500/10' :
                order.status === 'ready' ? 'bg-purple-500/10' :
                order.status === 'completed' ? 'bg-green-500/10' :
                order.status === 'cancelled' ? 'bg-destructive/10' :
                'bg-gray-500/10'
              ]">
                <Icon
:name="
                  order.status === 'pending' ? 'lucide:package-plus' :
                  order.status === 'preparing' ? 'lucide:package-check' :
                  order.status === 'ready' ? 'lucide:truck' :
                  order.status === 'completed' ? 'lucide:check' :
                  order.status === 'cancelled' ? 'lucide:x' :
                  'lucide:x-circle'
                " :class="[
                  'size-5',
                  order.status === 'pending' ? 'text-blue-500' :
                  order.status === 'preparing' ? 'text-orange-500' :
                  order.status === 'ready' ? 'text-purple-500' :
                  order.status === 'completed' ? 'text-green-500' :
                  order.status === 'cancelled' ? 'text-destructive' :
                  'text-gray-500'
                ]" />
              </div>
              Estado del pedido
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div class="space-y-4">
              <div class="flex items-center gap-2">
                <Badge
:class="[
                  order.status === 'pending' ? 'bg-blue-500/10 text-blue-500' :
                  order.status === 'preparing' ? 'bg-orange-500/10 text-orange-500' :
                  order.status === 'ready' ? 'bg-purple-500/10 text-purple-500' :
                  order.status === 'completed' ? 'bg-green-500/10 text-green-500' :
                  order.status === 'cancelled' ? 'bg-destructive/10 text-destructive' :
                  'bg-gray-500/10 text-gray-500'
                ]">
                  {{ 
                    order.status === 'pending' ? 'Pedido recibido' :
                    order.status === 'preparing' ? 'Procesando pedido' :
                    order.status === 'ready' ? 'Pedido listo' :
                    order.status === 'completed' ? 'Pedido completado' :
                    order.status === 'cancelled' ? 'Pedido cancelado' :
                    'Estado desconocido'
                  }}
                </Badge>
                <span class="text-sm text-muted-foreground">
                  Última actualización: {{ formatDateTime(order.updatedAt) }}
                </span>
              </div>

              <!-- Línea de tiempo -->
              <div class="relative pt-8">
                <div class="absolute left-0 w-px h-full -translate-x-1/2 bg-border" />
                <div class="space-y-8">
                  <div v-for="(timestamp, status) in order.stateTimestamps" :key="status" class="relative pl-6">
                    <div
v-if="timestamp" :class="[
                      'absolute left-0 w-3 h-3 rounded-full -translate-x-1/2',
                      status === order.status ? 'bg-primary ring-4 ring-primary/10' : 'bg-muted-foreground/30'
                    ]" />
                    <div class="space-y-1">
                      <p class="text-sm font-medium">
                        {{ 
                          status === 'pending' ? 'Pedido recibido' :
                          status === 'preparing' ? 'Procesando pedido' :
                          status === 'ready' ? 'Pedido listo' :
                          status === 'completed' ? 'Pedido completado' :
                          status === 'cancelled' ? 'Pedido cancelado' :
                          status === 'refunded' ? 'Pedido reembolsado' :
                          'Estado desconocido'
                        }}
                      </p>
                      <p v-if="timestamp" class="text-xs text-muted-foreground">
                        {{ formatDateTime(timestamp) }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Productos -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Icon name="lucide:shopping-bag" class="size-5" />
              Productos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div class="space-y-4 divide-y divide-border">
              <div 
                v-for="item in order.items" 
                :key="item._id" 
                class="flex gap-4 py-4 first:pt-0 last:pb-0"
              >
                <!-- Imagen del producto -->
                <div class="relative w-24 h-24 overflow-hidden rounded-md shrink-0">
                  <NuxtImg 
                    v-if="item.media?.length" 
                    :src="item.media[0].urls?.medium" 
                    alt="Producto" 
                    class="object-cover w-full h-full" 
                  />
                  <div v-else class="flex items-center justify-center w-full h-full bg-gray-100">
                    <Icon name="ix:no-image" class="w-8 h-8 text-muted-foreground/50" />
                  </div>
                </div>

                <!-- Detalles del producto -->
                <div class="flex flex-col justify-between flex-1">
                  <div>
                    <h3 class="text-lg font-bold text-foreground">{{ item.name?.es }}</h3>
                    
                    <!-- Modificadores -->
                    <div v-if="item.modifiers?.length" class="mt-2 space-y-1 text-sm text-muted-foreground">
                      <div v-for="mod in item.modifiers" :key="mod._id">
                        {{ mod.name?.es }}: {{ formatModifierValue(mod) }}
                      </div>
                    </div>
                  </div>

                  <div class="flex items-center justify-between mt-2">
                    <span class="text-sm text-muted-foreground">Cantidad: {{ item.quantity }}</span>
                    <span class="font-medium">{{ formatPrice(item.totalPrice) }}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Información de envío -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Icon name="lucide:truck" class="size-5" />
              {{ order.type === 'delivery' ? 'Información de envío' : 'Recogida en tienda' }}
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div v-if="order.type === 'delivery'" class="space-y-2">
              <p class="font-medium">Dirección de envío:</p>
              <div class="text-sm whitespace-pre-line text-muted-foreground">
                {{ formatFullAddress(order.deliveryAddress) }}
              </div>
            </div>
            <div v-else class="space-y-2">
              <p class="font-medium">Dirección de la tienda:</p>
              <div class="text-sm whitespace-pre-line text-muted-foreground">
                {{ formatFullAddress(storeAddress) }}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <!-- Resumen y acciones (col-span-4) -->
      <div class="space-y-6 lg:col-span-4">
        <!-- Resumen del pedido -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Icon name="lucide:receipt" class="size-5" />
              Resumen
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="space-y-2">
              <!-- Subtotal -->
              <div class="flex justify-between">
                <span class="text-muted-foreground">Subtotal</span>
                <span>{{ formatPrice(order.totals.subtotal) }}</span>
              </div>

              <!-- Descuento -->
              <div v-if="order.totals.discount" class="flex justify-between text-primary">
                <span>Descuento</span>
                <span>-{{ formatPrice(order.totals.discount) }}</span>
              </div>

              <!-- Envío -->
              <div class="flex justify-between">
                <span class="text-muted-foreground">Envío</span>
                <span>{{ formatPrice(order.totals.deliveryFee) }}</span>
              </div>

              <Separator />

              <!-- Total -->
              <div class="flex justify-between font-medium">
                <span>Total</span>
                <span>{{ formatPrice(order.totals.total) }}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Información del pago -->
        <Card>
          <CardHeader>
            <CardTitle class="flex items-center gap-2">
              <Icon name="lucide:credit-card" class="size-5" />
              Información del pago
            </CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="space-y-2">
              <div class="flex justify-between">
                <span class="text-muted-foreground">Método</span>
                <span>{{ 
                  order.payment.method === 'card' ? 'Tarjeta' :
                  order.payment.method === 'cash' ? 'Efectivo' :
                  'Desconocido'
                }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted-foreground">Estado</span>
                <Badge :variant="order.payment.status === 'paid' ? 'default' : 'destructive'">
                  {{ 
                    order.payment.status === 'paid' ? 'Pagado' :
                    order.payment.status === 'pending' ? 'Pendiente' :
                    order.payment.status === 'failed' ? 'Fallido' :
                    'Desconocido'
                  }}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Acciones -->
        <div class="flex flex-col gap-2">
          <Button as-child>
            <NuxtLink to="/account/orders">
              <Icon name="lucide:package" class="w-4 h-4 mr-2" />
              Ver mis pedidos
            </NuxtLink>
          </Button>
          <Button variant="outline" as-child>
            <NuxtLink to="/">
              <Icon name="lucide:shopping-bag" class="w-4 h-4 mr-2" />
              Ir a la tienda
            </NuxtLink>
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useEcommerceStore } from '@/stores/modules/ecommerce'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { EmptyState } from '~/components/ui/empty-state'

const route = useRoute()
const ecommerceStore = useEcommerceStore()

// Estado
const isLoading = ref(true)
const error = ref('')
const order = ref<any>(null)

// Dirección de la tienda
const storeAddress = {
  street: 'Calle Ejemplo, 123',
  city: 'Ciudad',
  state: 'Provincia',
  zipCode: '12345',
  country: 'ES'
}

// Cargar el pedido
onMounted(async () => {
  try {
    const orderId = route.query.orderId
    if (!orderId) {
      throw new Error('ID de pedido no válido')
    }
    
    order.value = await ecommerceStore.getOrder(orderId as string)
    
    if (!order.value) {
      throw new Error('Pedido no encontrado')
    }
  } catch (err: any) {
    console.error('Error al cargar el pedido:', err)
    error.value = err.message || 'Error al cargar el pedido'
    toast.error('Error', {
      description: 'No se pudo cargar el pedido'
    })
  } finally {
    isLoading.value = false
  }
})

// Funciones auxiliares
function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

function formatDateTime(date: string | Date): string {
  if (!date) return ''
  const dateObj = new Date(date)
  return dateObj.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function formatFullAddress(address: any): string {
  if (!address) return ''
  const parts = [
    address.street,
    `${address.zipCode} ${address.city}`,
    address.state,
    formatCountry(address.country)
  ]
  return parts.filter(Boolean).join('\n')
}

function formatCountry(countryCode: string): string {
  const countries: Record<string, string> = {
    ES: 'España',
    PT: 'Portugal',
    FR: 'Francia'
  }
  return countries[countryCode] || countryCode
}

function formatModifierValue(modifier: any): string {
  if (!modifier) return ''
  
  if (modifier.type === 'color') {
    return modifier.value?.label?.es || ''
  }
  
  if (modifier.type === 'single') {
    return modifier.value?.label?.es || ''
  }
  
  if (['multiple', 'multiple_custom'].includes(modifier.type)) {
    if (Array.isArray(modifier.value)) {
      return modifier.value
        .map(v => v.label?.es || '')
        .filter(Boolean)
        .join(', ')
    }
    return modifier.value?.label?.es || ''
  }
  
  if (modifier.type === 'text') {
    return modifier.value || ''
  }
  
  return ''
}

// Meta
definePageMeta({
  layout: 'order'
})
</script> 