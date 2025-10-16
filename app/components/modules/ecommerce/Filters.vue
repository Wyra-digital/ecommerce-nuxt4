<template>
  <div class="transition-all duration-300">
    <!-- Filtros de precio -->
    <div class="mb-6">
      <Collapsible v-model:open="isPriceOpen">
        <CollapsibleTrigger class="flex items-center justify-between w-full transition-colors duration-300 hover:text-primary">
          <h3 class="text-lg font-bold">Precio</h3>
          <Icon 
            :name="isPriceOpen ? 'heroicons:chevron-up' : 'heroicons:chevron-down'" 
            class="w-5 h-5 transition-transform duration-300"
          />
        </CollapsibleTrigger>
        <CollapsibleContent class="py-3 overflow-visible transition-all duration-300">
          <div class="flex flex-col space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs">{{ formatPrice(priceRange[0]) }}</span>
              <span class="text-xs">{{ formatPrice(priceRange[1]) }}</span>
            </div>
            <Slider
              v-model="priceRange"
              :min="minPrice"
              :max="maxPrice"
              :step="1"
              class="w-full transition-colors duration-300"
              @update:model-value="applyFilters"
            />
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Slider } from '@/components/ui/slider'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

const props = defineProps({
  maxPrice: {
    type: Number,
    default: 1000
  },
  products: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['apply-filters'])

const isPriceOpen = ref(true)

// Calcular precio mínimo y máximo de los productos
const minPrice = computed(() => {
  if (!props.products.length) return 0
  return Math.min(...props.products.map(p => {
    const onlineLocation = p.locations?.find(loc => loc.location === 'Tienda Online')
    return onlineLocation?.price || 0
  }))
})

const maxPrice = computed(() => {
  if (!props.products.length) return props.maxPrice
  return Math.max(...props.products.map(p => {
    const onlineLocation = p.locations?.find(loc => loc.location === 'Tienda Online')
    return onlineLocation?.price || 0
  }))
})

const priceRange = ref([minPrice.value, maxPrice.value])
const sortBy = ref('popular')
const filters = ref({
  inStock: false,
  onSale: false
})

function formatPrice(price) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

function applyFilters() {
  emit('apply-filters', {
    priceRange: priceRange.value,
    sortBy: sortBy.value,
    filters: filters.value
  })
}

// Actualizar el rango de precios cuando cambian los productos
watch(() => props.products, (newProducts) => {
  if (newProducts.length) {
    priceRange.value = [minPrice.value, maxPrice.value]
  }
}, { immediate: true })
</script> 