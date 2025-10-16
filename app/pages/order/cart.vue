<template>
  <div class="container py-12 mx-auto">
    <div class="flex flex-col gap-6">
      <!-- Título y navegación -->
      <div class="flex flex-col gap-1">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">
                Inicio
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/tienda">
                Tienda
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Carrito</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground font-title">Carrito de Compra</h1>
        <p class="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl">Revisa tus productos y continúa con el proceso de compra</p>
      </div>

      <!-- Estado de carga -->
      <div v-if="isLoading" class="flex flex-col items-center justify-center py-12">
        <Icon name="svg-spinners:ring-resize" class="w-12 h-12 mb-4 animate-spin" />
        <p class="text-muted-foreground">Cargando tu carrito...</p>
      </div>

      <!-- Carrito vacío -->
      <div v-else-if="cartIsEmpty" class="flex flex-col items-center justify-center py-12 text-center">
        <Icon name="ph:shopping-cart" class="w-16 h-16 mb-4 text-muted-foreground" />
        <h3 class="text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-2 font-title">Tu carrito está vacío</h3>
        <p class="text-lg text-muted-foreground mb-6">No tienes productos en tu carrito de compras</p>
        <Button as-child>
          <NuxtLink to="/tienda">Ir a la tienda</NuxtLink>
        </Button>
      </div>

      <!-- Contenido del carrito -->
      <div v-else class="grid grid-cols-1 gap-8 md:gap-12 lg:grid-cols-12">
        <!-- Productos en el carrito -->
        <div class="space-y-6 lg:col-span-8">
          <!-- Lista de productos -->
          <div class="divide-y divide-border">
            <div v-for="item in cartItems" :key="item._id" class="flex gap-4 py-4 sm:flex-row">
              <!-- Imagen del producto -->
              <div class="relative w-24 h-24 overflow-hidden rounded-md shrink-0">
                <NuxtImg 
                  v-if="item.product.media?.length" 
                  :src="item.product.media[0].urls?.medium" 
                  alt="Producto" 
                  class="object-cover w-full h-full" 
                />
                <div v-else class="flex items-center justify-center w-full h-full bg-gray-100">
                  <Icon name="ix:no-image" class="w-8 h-8 text-muted-foreground/50" />
                </div>
              </div>

              <!-- Detalles del producto -->
              <div class="flex flex-col justify-between flex-1 gap-2">
                <div>
                  <h3 class="text-lg font-bold text-foreground">{{ item.product.name?.es }}</h3>
                  
                  <!-- Modificadores seleccionados -->
                  <div v-if="item.selectedModifiers && item.selectedModifiers.length" class="mt-2 text-xs text-muted-foreground">
                    <div v-if="item.selectedModifiers.type === 'printing'" class="space-y-1">
                      <p>Personalización:</p>
                      <ul class="pl-4 list-disc">
                        <li v-for="(zoneData, zoneId) in item.selectedModifiers.zones" :key="zoneId">
                          {{ zoneId }}: {{ zoneData.Tamaño?.label?.es }} 
                          <span v-if="zoneData.Tamaño?.priceIncrement" class="text-primary">
                            (+{{ formatPrice(zoneData.Tamaño.priceIncrement) }})
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div v-else class="space-y-1">
                      <p>Opciones seleccionadas:</p>
                      <ul class="pl-4 list-disc">
                        <template v-for="(selection, modId) in item.selectedModifiers" :key="modId">
                          <li v-if="typeof selection === 'object' && 'label' in selection">
                            {{ selection.label?.es }} 
                            <span v-if="selection.priceIncrement" class="text-primary">
                              (+{{ formatPrice(selection.priceIncrement) }})
                            </span>
                          </li>
                        </template>
                      </ul>
                    </div>
                  </div>
                </div>

                <div class="flex flex-col items-start justify-start gap-2 mt-auto md:flex-row md:items-center md:justify-between">
                  <!-- Controles de cantidad -->
                  <div class="flex items-center">
                    <Button
                      variant="outline"
                      size="icon"
                      class="w-8 h-8 rounded-r-none"
                      @click="updateQuantity(item._id, item.quantity - 1)"
                    >
                      <Icon name="lucide:minus" class="w-4 h-4" />
                    </Button>
                    <Input
                      v-model.number="item.quantity"
                      type="number"
                      min="1"
                      class="w-12 h-8 text-center rounded-none"
                      @input="validateAndUpdateQuantity(item._id, $event)"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      class="w-8 h-8 rounded-l-none"
                      @click="updateQuantity(item._id, item.quantity + 1)"
                    >
                      <Icon name="lucide:plus" class="w-4 h-4" />
                    </Button>
                  </div>

                  <!-- Precio y botón eliminar -->
                  <div class="flex items-center gap-4">
                    <p class="text-base font-bold">{{ formatPrice(item.totalPrice) }}</p>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      class="w-8 h-8 text-destructive hover:text-destructive/80 hover:bg-destructive/10"
                      @click="removeFromCart(item._id)"
                    >
                      <Icon name="lucide:trash-2" class="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Botón de seguir comprando -->
          <div class="flex flex-wrap items-center justify-between gap-2 pt-4">
            <Button variant="outline" @click="router.push('/tienda')">
              <Icon name="lucide:arrow-left" class="w-4 h-4 mr-2" />
              Seguir comprando
            </Button>

            <Button variant="outline" class="text-destructive hover:text-destructive hover:bg-destructive/10" @click="confirmResetCart">
              <Icon name="lucide:trash-2" class="w-4 h-4 mr-2" />
              Vaciar carrito
            </Button>
          </div>
        </div>

        <!-- Resumen y botones de acción -->
        <div class="space-y-6 lg:col-span-4">
          <Card>
            <CardHeader class="px-6">
              <CardTitle>Resumen</CardTitle>
            </CardHeader>
            <CardContent class="px-6">
              <div class="space-y-4">
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Subtotal</span>
                  <span>{{ formatPrice(cartTotal) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Envío</span>
                  <span>Calculado en el siguiente paso</span>
                </div>
                <Separator />
                <div class="flex justify-between font-bold">
                  <span>Total</span>
                  <span>{{ formatPrice(cartTotal) }}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter class="flex-col gap-2 px-6">
              <Button class="w-full" size="lg" @click="proceedToCheckout">
                Continuar con la compra
              </Button>
            </CardFooter>
          </Card>

          <!-- Información de envío y seguridad -->
          <Card>
            <CardContent class="p-6 space-y-4">
              <div class="flex items-center gap-2">
                <Icon name="lucide:truck" class="w-5 h-5 text-muted-foreground" />
                <span class="text-sm">Envíos a toda España</span>
              </div>
              <div class="flex items-center gap-2">
                <Icon name="lucide:shield-check" class="w-5 h-5 text-muted-foreground" />
                <span class="text-sm">Pago seguro</span>
              </div>
              <div class="flex items-center gap-2">
                <Icon name="lucide:rotate-ccw" class="w-5 h-5 text-muted-foreground" />
                <span class="text-sm">Devoluciones en 14 días</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>

    <!-- Diálogo de confirmación para vaciar carrito -->
    <Dialog v-model:open="showResetDialog">
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Vaciar el carrito?</DialogTitle>
          <DialogDescription>
            Esta acción eliminará todos los productos de tu carrito. ¿Estás seguro de que deseas continuar?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" @click="showResetDialog = false">Cancelar</Button>
          <Button variant="destructive" @click="resetCart">Vaciar carrito</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useEcommerceStore } from '~/stores/modules/ecommerce'
import { storeToRefs } from 'pinia'
import { toast } from 'vue-sonner'

// Componentes UI
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator, BreadcrumbPage } from '@/components/ui/breadcrumb'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

const router = useRouter()
const store = useEcommerceStore()

// Referencias del store
const { 
  cartItems, 
  cartTotal, 
  cartQuantity, 
  cartIsEmpty,
  cartIsLoading
} = storeToRefs(store)

// Estado local
const isLoading = ref(true)
const showResetDialog = ref(false)

// Cargar carrito y categorías
onMounted(async () => {
  isLoading.value = true
  
  try {
    // Cargar categorías si no están cargadas
    if (store.categoriesData.length === 0) {
      await store.fetchCategories()
    }
    
    // Cargar carrito desde localStorage
    await store.loadCartFromLocalStorage()
  } catch (error) {
    console.error('Error al cargar el carrito:', error)
    toast.error('Error al cargar el carrito')
    router.push('/tienda')
  } finally {
    isLoading.value = false
  }
})

// Métodos
function formatPrice(price) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

function getCategoryName(categoryId) {
  if (!categoryId) return ''
  const category = store.categoriesData.find(cat => cat._id === categoryId)
  return category?.name?.es || ''
}

function updateQuantity(itemId, quantity) {
  if (quantity <= 0) {
    removeFromCart(itemId)
  } else {
    store.updateCartItem(itemId, quantity)
  }
}

function validateAndUpdateQuantity(itemId, event) {
  const input = event.target
  const value = parseInt(input.value)
  
  if (isNaN(value) || value < 1) {
    input.value = 1
    store.updateCartItem(itemId, 1)
  } else {
    store.updateCartItem(itemId, value)
  }
}

function removeFromCart(itemId) {
  store.removeFromCart(itemId)
  toast.success('Producto eliminado del carrito')
}

function confirmResetCart() {
  showResetDialog.value = true
}

function resetCart() {
  store.resetCart()
  showResetDialog.value = false
  toast.success('Carrito vaciado')
  router.push('/tienda')
}

function proceedToCheckout() {
  if (cartIsEmpty.value) {
    toast.error('Tu carrito está vacío')
    router.push('/tienda')
    return
  }
  
  router.push('/order/checkout')
}

// Meta de la página
definePageMeta({
  title: 'Carrito de Compra',
  description: 'Revisa y gestiona los productos en tu carrito de compra',
  layout: 'order'
})
</script> 