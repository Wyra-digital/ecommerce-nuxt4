<template>
  <NuxtLink 
    :to="`/tienda/${currentCategory?.slug?.es || 'general'}/${product.slug?.es || ''}`"
    class="block group"
  >
    <div 
      class="overflow-hidden transition-all duration-300 cursor-pointer"
      :class="{
        'bg-transparent': view === 'grid'
      }"
    >
      <div class="relative">
        <div 
          class="overflow-hidden bg-gray-200"
          :class="{
            'w-full aspect-square': view === 'grid',
          }"
        >

          <NuxtImg 
            v-if="product.media && product.media[0] && product.media[0].urls" 
            :src="product.media[0].urls.medium" 
            :alt="product.media[0].alt || product.name.es" 
            class="object-cover object-center w-full h-full transition-transform duration-300 group-hover:scale-105" 
          />
          <div v-else class="flex items-center justify-center w-full h-full">
            <Icon name="heroicons:photo" class="w-10 h-10 text-muted-foreground" />
          </div>
        </div>
        <!--Badges-->
        <div class="absolute flex gap-2 top-2 right-2">
          <Badge v-for="badge in product.badges" :key="badge.id" :style="{ backgroundColor: badge.color }">
            {{ badge.text }}
          </Badge>
        </div>
      </div>

      
      <div 
        class="py-3 transition-colors duration-300"
        :class="{

        }"
      >
        <p class="text-xs transition-colors duration-300 text-muted-foreground">{{ currentCategory?.name?.es }}</p>
        <h3 class="text-sm font-bold truncate transition-colors duration-300 group-hover:opacity-80">{{ product.name?.es }}</h3>
        <div class="flex items-center justify-between mt-auto">
          <div>
            <span v-if="product.discount" class="mr-2 text-sm line-through text-muted-foreground">{{ formatPrice(product.originalPrice) }}</span>
            <span class="text-base font-bold text-primary">{{ formatPrice(onlinePrice) }}</span>
          </div>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup>
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { computed, onMounted } from 'vue'
import { useEcommerceStore } from '~/stores/modules/ecommerce'

const store = useEcommerceStore()

const props = defineProps({
  product: {
    type: Object,
    required: true,
    default: () => ({
      id: '',
      name: '',
      category: '',
      slug: '',
      image: '',
      locations: [],
      badges: []
    })
  },
  view: {
    type: String,
    default: 'grid',
    validator: (value) => ['grid', 'list'].includes(value)
  }
})

onMounted(() => {
  console.log('ProductCard - Producto recibido:', props.product)
  console.log('ProductCard - Slug del producto:', props.product.slug)
  console.log('ProductCard - Categoría actual:', currentCategory.value)
})

const emit = defineEmits(['add-to-cart'])

// Obtener la categoría actual
const currentCategory = computed(() => {
  const categoryId = props.product.category_level_3 || props.product.category_level_2 || props.product.category_level_1
  return store.categoriesData.find(cat => cat._id === categoryId)
})

// Obtener el precio de la localización Online
const onlinePrice = computed(() => {
  const onlineLocation = props.product.locations?.find(loc => loc.location === 'Tienda Online')
  return onlineLocation?.price || 0
})

function formatPrice(price) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR'
  }).format(price)
}

function addToCart(product) {
  emit('add-to-cart', product)
}
</script> 