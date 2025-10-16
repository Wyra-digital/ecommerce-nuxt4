<template>
  <div class="container py-12 mx-auto">
    <!-- Estado de carga -->
    <div v-if="isLoading" class="flex items-center justify-center min-h-[50vh]">
      <Icon name="svg-spinners:ring-resize" class="w-8 h-8 animate-spin" />
    </div>

    <!-- Contenido principal -->
    <div v-else class="grid gap-8 lg:grid-cols-12">
      <!-- Formularios (col-span-8) -->
      <div class="space-y-6 lg:col-span-8">
        <!-- Datos personales -->
        <Collapsible v-model:open="personalDataOpen" default-open force-mount>
          <Card>
            <CollapsibleTrigger class="w-full">
              <CardHeader class="flex items-center !flex-row !justify-between cursor-pointer text-start">
                <div class="flex items-center gap-4">
                  <div class="flex items-center justify-center rounded-full size-10 bg-primary/10">
                    <Icon name="lucide:user" class="size-5 text-primary" />
                  </div>
                  <div class="flex flex-col">
                    <CardTitle class="text-lg font-bold text-foreground">Datos personales</CardTitle>
                    <p class="text-base text-muted-foreground">Información necesaria para tu pedido</p>
                  </div>
                </div>
                <div class="flex items-center gap-4">
                  <Icon 
                    :name="isPersonalDataValid ? 'lucide:check-circle' : 'lucide:circle'" 
                    class="size-5"
                    :class="isPersonalDataValid ? 'text-primary' : 'text-muted-foreground/30'"
                  />
                  <Icon 
                    name="lucide:chevron-down" 
                    class="transition-transform duration-200 size-5"
                    :class="{ 'rotate-180': personalDataOpen }"
                  />
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent class="pt-0 space-y-4">
                <!-- Formulario de datos personales -->
                <form class="space-y-4">
                  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <!-- Nombre -->
                    <FormField v-slot="{ field, errorMessage }" name="firstName">
                      <FormItem>
                        <FormLabel>Nombre</FormLabel>
                        <FormControl>
                          <Input 
                            v-model="formData.firstName"
                            placeholder="Tu nombre"
                            v-bind="field"
                          />
                        </FormControl>
                        <FormMessage>{{ errorMessage }}</FormMessage>
                      </FormItem>
                    </FormField>

                    <!-- Apellidos -->
                    <FormField v-slot="{ field, errorMessage }" name="lastName">
                      <FormItem>
                        <FormLabel>Apellidos</FormLabel>
                        <FormControl>
                          <Input 
                            v-model="formData.lastName"
                            placeholder="Tus apellidos"
                            v-bind="field"
                          />
                        </FormControl>
                        <FormMessage>{{ errorMessage }}</FormMessage>
                      </FormItem>
                    </FormField>

                    <!-- Email -->
                    <FormField v-slot="{ field, errorMessage }" name="email">
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input 
                            v-model="formData.email"
                            type="email"
                            placeholder="tu@email.com"
                            v-bind="field"
                          />
                        </FormControl>
                        <FormMessage>{{ errorMessage }}</FormMessage>
                      </FormItem>
                    </FormField>

                    <!-- Teléfono -->
                    <FormField v-slot="{ field, errorMessage }" name="phone">
                      <FormItem>
                        <FormLabel>
                          Teléfono 
                          <span class="text-xs text-muted-foreground">(opcional)</span>
                        </FormLabel>
                        <div class="flex gap-2">
                          <FormControl>
                            <Popover v-model:open="openPhonePrefix">
                              <PopoverTrigger as-child>
                                <Button
                                  variant="outline"
                                  role="combobox"
                                  class="w-[84px] justify-between"
                                  :disabled="!formData.phone"
                                >
                                  {{ formData.phonePrefix || "+34" }}
                                  <Icon name="lucide:chevron-down" class="w-4 h-4 opacity-50" />
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent class="w-[200px] p-0">
                                <Command>
                                  <CommandInput placeholder="Buscar prefijo..." />
                                  <CommandList>
                                    <CommandEmpty>No se encontraron resultados</CommandEmpty>
                                    <CommandGroup>
                                      <CommandItem
                                        v-for="prefix in phonePrefixes"
                                        :key="prefix.code"
                                        :value="prefix.prefix"
                                        @select="formData.phonePrefix = prefix.prefix"
                                      >
                                        {{ prefix.name }} ({{ prefix.prefix }})
                                      </CommandItem>
                                    </CommandGroup>
                                  </CommandList>
                                </Command>
                              </PopoverContent>
                            </Popover>
                          </FormControl>
                          <FormControl>
                            <Input 
                              v-model="formData.phone"
                              type="tel"
                              placeholder="666777888"
                              class="flex-1"
                              v-bind="field"
                            />
                          </FormControl>
                        </div>
                        <FormMessage>{{ errorMessage }}</FormMessage>
                      </FormItem>
                    </FormField>
                  </div>

                  <!-- Crear cuenta (solo si no está autenticado) -->
                  <div v-if="!authStore.currentUser" class="space-y-4">
                    <div class="flex items-center space-x-2">
                      <Checkbox 
                        id="createAccount"
                        v-model="createAccount"
                      />
                      <Label 
                        for="createAccount"
                        class="text-sm leading-none text-muted-foreground"
                      >
                        Crear una cuenta con estos datos
                      </Label>
                    </div>

                    <!-- Campo de contraseña (si createAccount es true) -->
                    <div v-if="createAccount" class="space-y-2">
                      <FormField v-slot="{ field, errorMessage }" name="password">
                        <FormItem>
                          <FormLabel>
                            Contraseña 
                            <span class="text-destructive">*</span>
                            <span class="text-xs text-muted-foreground">(mínimo 8 caracteres)</span>
                          </FormLabel>
                          <FormControl>
                            <div class="relative">
                              <Input 
                                v-model="formData.password"
                                :type="showPassword ? 'text' : 'password'"
                                placeholder="********"
                                v-bind="field"
                              />
                              <button 
                                type="button"
                                class="absolute flex items-center justify-center -translate-y-1/2 right-3 top-1/2 text-muted-foreground hover:text-foreground"
                                @click="showPassword = !showPassword"
                              >
                                <Icon 
                                  :icon="showPassword ? 'lucide:eye-off' : 'lucide:eye'" 
                                  class="w-4 h-4"
                                />
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage>{{ errorMessage }}</FormMessage>
                        </FormItem>
                      </FormField>
                    </div>
                  </div>
                </form>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        <!-- Dirección de envío -->
        <Collapsible v-model:open="shippingOpen" force-mount>
          <Card>
            <CollapsibleTrigger class="w-full">
              <CardHeader class="flex items-center !flex-row !justify-between cursor-pointer text-start">
                <div class="flex items-center gap-4">
                  <div class="flex items-center justify-center rounded-full size-10 bg-primary/10">
                    <Icon name="lucide:truck" class="size-5 text-primary" />
                  </div>
                  <div class="flex flex-col">
                    <CardTitle class="text-lg font-bold text-foreground">Dirección de envío</CardTitle>
                    <p class="text-base text-muted-foreground">Elige cómo quieres recibir tu pedido</p>
                  </div>
                </div>
                <div class="flex items-center gap-4">
                  <Icon 
                    :name="isShippingValid ? 'lucide:check-circle' : 'lucide:circle'" 
                    class="size-5"
                    :class="isShippingValid ? 'text-primary' : 'text-muted-foreground/30'"
                  />
                  <Icon 
                    name="lucide:chevron-down" 
                    class="transition-transform duration-200 size-5"
                    :class="{ 'rotate-180': shippingOpen }"
                  />
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent class="pt-0 space-y-4">
                <!-- Método de envío -->
                <div class="space-y-4">
                  <Label>Método de envío</Label>
                  <RadioGroup 
                    :model-value="formData.shippingMethod"
                    name="shippingMethod"
                    class="grid gap-4" 
                    @update:model-value="(value: string) => setShippingMethod(value)"
                  >
                    <div 
                      class="relative flex items-center p-4 space-x-3 transition-colors border rounded-lg cursor-pointer hover:bg-muted"
                      @click="setShippingMethod('pickup')"
                    >
                      <RadioGroupItem id="pickup" value="pickup" />
                      <Label for="pickup" class="flex-1 cursor-pointer">
                        <div class="flex items-center justify-between">
                          <div class="space-y-1">
                            <p class="font-medium">Recoger en tienda</p>
                            <p class="text-sm text-muted-foreground">Recoge tu pedido en cualquiera de nuestras tiendas</p>
                          </div>
                          <span class="text-sm font-medium text-primary">Gratis</span>
                        </div>
                      </Label>
                    </div>

                    <div 
                      class="relative flex items-center p-4 space-x-3 transition-colors border rounded-lg cursor-pointer hover:bg-muted"
                      @click="setShippingMethod('delivery')"
                    >
                      <RadioGroupItem id="delivery" value="delivery" />
                      <Label for="delivery" class="flex-1 cursor-pointer">
                        <div class="flex items-center justify-between">
                          <div class="space-y-1">
                            <p class="font-medium">Envío a domicilio</p>
                            <p class="text-sm text-muted-foreground">Recibe tu pedido donde tú quieras</p>
                          </div>
                          <span class="text-sm font-medium">6,90€</span>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <!-- Dirección de envío (si es delivery) -->
                <div v-if="formData.shippingMethod === 'delivery'" class="space-y-4">
                  <Separator />
                  
                  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <!-- Dirección -->
                    <FormField v-slot="{ field, errorMessage }" name="address" class="md:col-span-2">
                      <FormItem>
                        <FormLabel>Dirección</FormLabel>
                        <FormControl>
                          <Input 
                            v-model="formData.address"
                            placeholder="Calle, número, piso..."
                            v-bind="field"
                          />
                        </FormControl>
                        <FormMessage>{{ errorMessage }}</FormMessage>
                      </FormItem>
                    </FormField>

                    <!-- Ciudad -->
                    <FormField v-slot="{ field, errorMessage }" name="city">
                      <FormItem>
                        <FormLabel>Ciudad</FormLabel>
                        <FormControl>
                          <Input 
                            v-model="formData.city"
                            placeholder="Ciudad"
                            v-bind="field"
                          />
                        </FormControl>
                        <FormMessage>{{ errorMessage }}</FormMessage>
                      </FormItem>
                    </FormField>

                    <!-- Código postal -->
                    <FormField v-slot="{ field, errorMessage }" name="postalCode">
                      <FormItem>
                        <FormLabel>Código postal</FormLabel>
                        <FormControl>
                          <Input 
                            v-model="formData.postalCode"
                            placeholder="00000"
                            v-bind="field"
                          />
                        </FormControl>
                        <FormMessage>{{ errorMessage }}</FormMessage>
                      </FormItem>
                    </FormField>
                  </div>
                </div>

                <!-- Selección de tienda (si es pickup) -->
                <div v-else class="space-y-4">
                  <Separator />
                  
                  <FormField v-slot="{ field, errorMessage }" name="pickupLocation">
                    <FormItem>
                      <FormLabel>Tienda de recogida</FormLabel>
                      <Select v-model="formData.pickupLocation" v-bind="field">
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona una tienda" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem 
                            v-for="location in physicalLocations" 
                            :key="location._id" 
                            :value="location._id"
                          >
                            <div class="flex flex-col gap-1">
                              <span class="font-medium">{{ location.name }}</span>
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage>{{ errorMessage }}</FormMessage>
                    </FormItem>
                  </FormField>

                  <!-- Mostrar información de la tienda seleccionada -->
                  <div v-if="selectedLocation" class="p-4 space-y-2 border rounded-lg">
                    <div class="flex items-center gap-2">
                      <Icon name="lucide:map-pin" class="w-4 h-4 text-primary" />
                      <span class="text-sm">{{ selectedLocation.address.address }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <Icon name="lucide:phone" class="w-4 h-4 text-primary" />
                      <span class="text-sm">{{ selectedLocation.phone.prefix }} {{ selectedLocation.phone.number }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <Icon name="lucide:clock" class="w-4 h-4 text-primary" />
                      <span class="text-sm">Horario de recogida: L-J 10:30-18:00, V 10:30-16:00</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        <!-- Método de pago -->
        <Collapsible v-model:open="paymentOpen" force-mount>
          <Card>
            <CollapsibleTrigger class="w-full">
              <CardHeader class="flex items-center !flex-row !justify-between cursor-pointer text-start">
                <div class="flex items-center gap-4">
                  <div class="flex items-center justify-center rounded-full size-10 bg-primary/10">
                    <Icon name="lucide:credit-card" class="size-5 text-primary" />
                  </div>
                  <div class="flex flex-col">
                    <CardTitle class="text-lg font-bold text-foreground">Método de pago</CardTitle>
                    <p class="text-base text-muted-foreground">Elige cómo quieres pagar tu pedido</p>
                  </div>
                </div>
                <div class="flex items-center gap-4">
                  <Icon 
                    :name="isPaymentValid ? 'lucide:check-circle' : 'lucide:circle'" 
                    class="size-5"
                    :class="isPaymentValid ? 'text-primary' : 'text-muted-foreground/30'"
                  />
                  <Icon 
                    name="lucide:chevron-down" 
                    class="transition-transform duration-200 size-5"
                    :class="{ 'rotate-180': paymentOpen }"
                  />
                </div>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent class="pt-0 space-y-4">
                <RadioGroup 
                  v-model="formData.paymentMethod" 
                  class="grid gap-4"
                  @update:model-value="(value) => setFieldValue('paymentMethod', value)"
                >
                  <!-- Pago en efectivo (solo para pickup) -->
                  <div 
                    v-if="formData.shippingMethod === 'pickup'"
                    class="relative flex items-center p-4 space-x-3 transition-colors border rounded-lg cursor-pointer hover:bg-muted"
                  >
                    <RadioGroupItem id="cash" value="cash" />
                    <Label for="cash" class="flex-1 cursor-pointer">
                      <div class="flex items-center justify-between">
                        <div class="space-y-1">
                          <p class="font-medium">Pago en tienda</p>
                          <p class="text-sm text-muted-foreground">Paga en efectivo o con tarjeta al recoger tu pedido</p>
                        </div>
                      </div>
                    </Label>
                  </div>

                  <!-- Pago con tarjeta -->
                  <div class="relative flex items-center p-4 space-x-3 transition-colors border rounded-lg cursor-pointer hover:bg-muted">
                    <RadioGroupItem id="card" value="card" />
                    <Label for="card" class="flex-1 cursor-pointer">
                      <div class="flex items-center justify-between">
                        <div class="space-y-1">
                          <p class="font-medium">Pago con tarjeta</p>
                          <p class="text-sm text-muted-foreground">Pago seguro con Stripe</p>
                        </div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      </div>

      <!-- Resumen del pedido (col-span-4) -->
      <div class="lg:col-span-4">
        <div class="sticky space-y-6 top-4">
          <Card>
            <CardHeader>
              <CardTitle class="text-lg font-bold text-foreground">Resumen del pedido</CardTitle>
            </CardHeader>
            <CardContent class="space-y-4">
              <!-- Lista de productos -->
              <div class="space-y-4 divide-y divide-border">
                <div 
                  v-for="item in cartItems" 
                  :key="item._id" 
                  class="flex gap-4 pt-4 first:pt-0"
                >
                  <!-- Imagen -->
                  <div class="relative w-16 h-16 overflow-hidden rounded-md shrink-0">
                    <NuxtImg 
                      v-if="item.product.media?.length" 
                      :src="item.product.media[0].urls?.small" 
                      alt="Producto" 
                      class="object-cover w-full h-full" 
                    />
                    <div v-else class="flex items-center justify-center w-full h-full bg-gray-100">
                      <Icon name="ix:no-image" class="w-6 h-6 text-muted-foreground/50" />
                    </div>
                  </div>

                  <!-- Detalles -->
                  <div class="flex flex-col flex-1">
                    <h4 class="text-base font-bold text-foreground">{{ item.product.name?.es }}</h4>
                    <div class="flex items-center justify-between mt-auto">
                      <span class="text-sm text-muted-foreground">x{{ item.quantity }}</span>
                      <span class="text-sm font-medium">{{ formatPrice(item.totalPrice) }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Costos -->
              <div class="pt-4 space-y-2 border-t">
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Subtotal</span>
                  <span>{{ formatPrice(cartSubtotal) }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Envío</span>
                  <span>{{ shippingCost > 0 ? formatPrice(shippingCost) : 'Gratis' }}</span>
                </div>
                <Separator />
                <div class="flex justify-between font-medium">
                  <span>Total</span>
                  <span>{{ formatPrice(orderTotal) }}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button 
                class="w-full" 
                size="lg"
                :disabled="isSubmitting"
                @click="processCheckout"
              >
                <template v-if="!isSubmitting">
                  Finalizar compra
                  <Icon name="lucide:arrow-right" class="w-4 h-4 ml-2" />
                </template>
                <template v-else>
                  <Icon name="svg-spinners:ring-resize" class="w-4 h-4 mr-2 animate-spin" />
                  Procesando...
                </template>
              </Button>
            </CardFooter>
          </Card>

          <!-- Información adicional -->
          <Card>
            <CardContent class="p-6 space-y-4">
              <div class="flex items-center gap-2">
                <Icon name="lucide:shield-check" class="w-5 h-5 text-muted-foreground" />
                <span class="text-sm">Pago seguro</span>
              </div>
              <div class="flex items-center gap-2">
                <Icon name="lucide:truck" class="w-5 h-5 text-muted-foreground" />
                <span class="text-sm">Envío en 24/48h</span>
              </div>
              <div class="flex items-center gap-2">
                <Icon name="lucide:headphones" class="w-5 h-5 text-muted-foreground" />
                <span class="text-sm">Soporte personalizado</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useEcommerceStore } from '@/stores/modules/ecommerce'
import { useConfigurationStore } from '@/stores/configuration'
import { storeToRefs } from 'pinia'
import { toast } from 'vue-sonner'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useAuthStore } from '@/stores/auth'

// Componentes UI
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Checkbox } from '@/components/ui/checkbox'

// Importar tipos necesarios
import type { OrderStatus, PaymentStatus } from '@/types/modules/ecommerce/orders'

// Router y stores
const router = useRouter()
const ecommerceStore = useEcommerceStore()
const configStore = useConfigurationStore()
const authStore = useAuthStore()

// Referencias del store
const { cartItems } = storeToRefs(ecommerceStore)
const { locations } = storeToRefs(configStore)

// Estado local
const isLoading = ref(true)
const isSubmitting = ref(false)
const openPhonePrefix = ref(false)

// Estados de los collapsibles
const personalDataOpen = ref(true)
const shippingOpen = ref(false)
const paymentOpen = ref(false)

// Añadir al script
const createAccount = ref(false)
const showPassword = ref(false)

// Definir tipos para los métodos
type ShippingMethod = 'delivery' | 'pickup'
type PaymentMethod = 'card' | 'cash'

// Formulario con valores iniciales correctos y tipos explícitos
const formData = ref<{
  firstName: string
  lastName: string
  email: string
  phonePrefix: string
  phone: string
  password: string
  shippingMethod: ShippingMethod
  address: string
  city: string
  postalCode: string
  pickupLocation: string
  paymentMethod: PaymentMethod
}>({
  firstName: '',
  lastName: '',
  email: '',
  phonePrefix: '+34',
  phone: '',
  password: '',
  shippingMethod: 'delivery',
  address: '',
  city: '',
  postalCode: '',
  pickupLocation: '',
  paymentMethod: 'card'
})

// Prefijos telefónicos
const phonePrefixes = [
  { code: 'ES', name: 'España', prefix: '+34' },
  { code: 'PT', name: 'Portugal', prefix: '+351' },
  { code: 'FR', name: 'Francia', prefix: '+33' },
  { code: 'GB', name: 'Reino Unido', prefix: '+44' },
  { code: 'DE', name: 'Alemania', prefix: '+49' }
]

// Computed
const cartSubtotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.totalPrice, 0)
})

const shippingCost = computed(() => {
  return formData.value.shippingMethod === 'delivery' ? 6.90 : 0
})

const orderTotal = computed(() => {
  return cartSubtotal.value + shippingCost.value
})

// Computed properties para validación
const isPersonalDataValid = computed(() => {
  const { firstName, lastName, email } = formData.value
  return firstName && lastName && email
})

const isShippingValid = computed(() => {
  const { shippingMethod, address, city, postalCode, pickupLocation } = formData.value
  if (shippingMethod === 'delivery') {
    return address && city && postalCode
  }
  return Boolean(pickupLocation)
})

const isPaymentValid = computed(() => {
  return Boolean(formData.value.paymentMethod)
})

// Watch para abrir automáticamente la siguiente sección cuando se complete la actual
watch(isPersonalDataValid, (valid) => {
  if (valid && !shippingOpen.value) {
    shippingOpen.value = true
  }
})

watch(isShippingValid, (valid) => {
  if (valid && !paymentOpen.value) {
    paymentOpen.value = true
  }
})

// Actualizar el watch para usar setFieldValue
watch(() => authStore.currentUser, async (user) => {
  if (user) {
    const firstName = user.name?.split(' ')[0] || ''
    const lastName = user.name?.split(' ').slice(1).join(' ') || ''
    const email = user.email || ''

    // Actualizar valores del formulario
    formData.value.firstName = firstName
    formData.value.lastName = lastName
    formData.value.email = email

    // Actualizar campos del formulario con validación
    await setFieldValue('firstName', firstName)
    await setFieldValue('lastName', lastName)
    await setFieldValue('email', email)

    // Si los datos son válidos, abrir la siguiente sección
    if (isPersonalDataValid.value) {
      shippingOpen.value = true
    }
  }
}, { immediate: true })

// Schema simplificado que solo valida los campos básicos
const validationSchema = toTypedSchema(z.object({
  firstName: z.string().min(1, 'El nombre es requerido'),
  lastName: z.string().min(1, 'Los apellidos son requeridos'),
  email: z.string().email('Email inválido'),
  phonePrefix: z.string().optional(),
  phone: z.string().optional(),
  password: z.string().optional(),
  shippingMethod: z.enum(['delivery', 'pickup']),
  address: z.string().optional(),
  city: z.string().optional(),
  postalCode: z.string().optional(),
  pickupLocation: z.string().optional(),
  paymentMethod: z.enum(['card', 'cash'])
}))

// Usar useForm con handleSubmit pero sin la validación compleja
const { handleSubmit: validateAndSubmit, setFieldValue, values, errors } = useForm({
  validationSchema,
  initialValues: formData.value
})

watch(errors, (newErrors) => {
  if (newErrors) {
    console.error(newErrors)
  }
})

// Sincronizar los valores del formulario con formData
watch(values, (newValues) => {
  if (newValues) {
    formData.value = { ...formData.value, ...newValues }
  }
})

// Mantener los valores iniciales correctos en formData y useForm
onMounted(() => {
  // Asegurarnos que los valores iniciales están establecidos
  setFieldValue('shippingMethod', formData.value.shippingMethod)
  setFieldValue('paymentMethod', formData.value.paymentMethod)
})

// Función simplificada para verificar secciones según nuestros propios computed properties
const checkSectionsAndOpen = () => {
  // Verificar datos personales
  if (!isPersonalDataValid.value) {
    personalDataOpen.value = true
    shippingOpen.value = false
    paymentOpen.value = false
    toast.error('Datos personales incompletos', {
      description: 'Por favor, completa tu nombre, apellidos y email'
    })
    return false
  }

  // Verificar envío
  if (!isShippingValid.value) {
    personalDataOpen.value = false
    shippingOpen.value = true
    paymentOpen.value = false
    
    const message = formData.value.shippingMethod === 'delivery' 
      ? 'Por favor, completa la dirección de envío'
      : 'Por favor, selecciona una tienda para recoger tu pedido'
    
    toast.error('Datos de envío incompletos', {
      description: message
    })
    return false
  }

  // Verificar método de pago
  if (!isPaymentValid.value) {
    personalDataOpen.value = false
    shippingOpen.value = false
    paymentOpen.value = true
    toast.error('Método de pago no seleccionado', {
      description: 'Por favor, selecciona un método de pago'
    })
    return false
  }

  return true
}

// Versión simplificada del handleSubmit
const processCheckout = validateAndSubmit(async (values) => {
  try {
    // Verificar todas las secciones manualmente con nuestros computed properties
    if (!checkSectionsAndOpen()) {
      return
    }

    isSubmitting.value = true

    // Verificar contraseña si se está creando cuenta
    if (createAccount.value && !authStore.currentUser) {
      if (!values.password || values.password.length < 8) {
        personalDataOpen.value = true
        shippingOpen.value = false
        paymentOpen.value = false
        toast.error('Contraseña inválida', {
          description: 'La contraseña debe tener al menos 8 caracteres'
        })
        return
      }

      try {
        await authStore.register({
          email: values.email,
          password: values.password,
          confirmPassword: values.password, 
          firstName: values.firstName,
          lastName: values.lastName,
          acceptPrivacy: true
        })
      } catch (_error) {
        toast.error('Error al crear la cuenta', {
          description: 'No se pudo crear la cuenta. Por favor, inténtalo de nuevo.'
        })
        return
      }
    }

    // Preparar los datos del pedido
    const orderData = {
      ...values,
      phonePrefix: values.phonePrefix || '',
      phone: values.phone || '',
      address: values.address || '',
      city: values.city || '',
      postalCode: values.postalCode || '',
      pickupLocation: values.pickupLocation || '',
      items: cartItems.value,
      subtotal: cartSubtotal.value,
      shipping: shippingCost.value,
      total: orderTotal.value,
      status: 'pending' as 'pending' | 'completed' | 'cancelled',
      paymentStatus: 'pending' as 'pending' | 'paid' | 'failed'
    }

    try {
      console.log('values', values)
      // Si es pago en efectivo, crear pedido directamente
      if (values.paymentMethod === 'cash') {
        const order = await ecommerceStore.createOrder(orderData)
        await ecommerceStore.clearCart()
        router.push(`/order/success?orderId=${order._id}`)
        return
      }
      
      // Si es pago con tarjeta, redirigir a la página de pago
      router.push({
        path: '/order/payment',
        query: {
          order: JSON.stringify(orderData)
        }
      })
    } catch (_error) {
      toast.error('Error al procesar el pedido', {
        description: 'No se pudo procesar tu pedido. Por favor, inténtalo de nuevo.'
      })
    }
  } catch (_error) {
    console.error('Error al procesar el pedido:', _error)
    toast.error('Error', {
      description: 'Ha ocurrido un error al procesar tu pedido'
    })
  } finally {
    isSubmitting.value = false
  }
})

// Inicialización
onMounted(async () => {
  try {
    isLoading.value = true
    
    // Cargar ubicaciones si no están cargadas
    if (locations.value.data.length === 0) {
      await configStore.fetchLocations()
    }

    // Cargar carrito si no está cargado
    if (cartItems.value.length === 0) {
      await ecommerceStore.initCart()
    }

    // Redirigir si el carrito está vacío
    if (cartItems.value.length === 0) {
      router.push('/order/cart')
      return
    }
  } catch (error) {
    console.error('Error al inicializar checkout:', error)
    toast.error('Error al cargar la página')
    router.push('/order/cart')
  } finally {
    isLoading.value = false
  }
})

// Meta
definePageMeta({
  title: 'Finalizar Compra',
  description: 'Completa tu pedido en Mimark',
  layout: 'order'
})

// Añadir computed property para filtrar ubicaciones físicas
const physicalLocations = computed(() => {
  if (!locations.value?.data) return []
  return locations.value.data.filter(location => 
    location.type === 'PHYSICAL' && location.isActive
  )
})

// Añadir computed para la tienda seleccionada
const selectedLocation = computed(() => {
  if (!formData.value.pickupLocation || !physicalLocations.value) return null
  return physicalLocations.value.find(loc => loc._id === formData.value.pickupLocation)
})

// Watch para limpiar campos según el método de envío
watch(() => formData.value.shippingMethod, (newMethod) => {
  if (newMethod === 'pickup') {
    // Limpiar campos de dirección
    formData.value.address = ''
    formData.value.city = ''
    formData.value.postalCode = ''
    setFieldValue('address', '')
    setFieldValue('city', '')
    setFieldValue('postalCode', '')
  } else {
    // Limpiar campo de ubicación
    formData.value.pickupLocation = ''
    setFieldValue('pickupLocation', '')
  }
}, { immediate: true })

// Añadir este watch para sincronizar el método de pago cuando cambia el método de envío
watch(() => formData.value.shippingMethod, (newMethod) => {
  if (newMethod === 'delivery') {
    formData.value.paymentMethod = 'card'
    setFieldValue('paymentMethod', 'card')
  }
}, { immediate: true })

// Métodos
function formatPrice(price: number) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

// Método de envío
const setShippingMethod = (method: string) => {
  const shippingMethod = method as ShippingMethod
  formData.value.shippingMethod = shippingMethod
  setFieldValue('shippingMethod', shippingMethod)
}
</script> 