<template>
  <div>
    <!-- Vista desktop: Sidebar vertical -->
    <div class="hidden md:block">
      <!-- Categorías principales (solo en la página principal de tienda) -->
      <div v-if="!category && mainCategories && mainCategories.length > 0" class="mb-6">
        <div class="space-y-3">
          <h3 class="text-lg font-bold">Categorías</h3>
          <ul class="my-3 space-y-2">
            <li v-for="cat in mainCategories" :key="cat._id">
              <NuxtLink 
                :to="`/tienda/${cat.slug.es}`"
                class="flex items-center transition-all duration-300 text-muted-foreground hover:text-primary hover:translate-x-1"
                :class="{ 'text-primary font-bold': isActive(cat.slug.es) }"
              >
                <span>{{ cat.name.es }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <!-- Subcategorías (solo en páginas de categoría) -->  
      <div v-if="category && subcategories && subcategories.length > 0" class="mb-6">
        <div class="space-y-3">
          <h3 class="text-lg font-bold">Subcategorías</h3>
          <ul class="my-3 space-y-2">
            <li v-for="subcat in subcategories" :key="subcat._id">
              <NuxtLink 
                :to="`/tienda/${subcat.slug.es}`"
                class="flex items-center transition-all duration-300 text-muted-foreground hover:text-primary hover:translate-x-1"
                :class="{ 'text-primary font-bold': isActive(subcat.slug.es) }"
              >
                <span>{{ subcat.name.es }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useEcommerceStore } from '~/stores/modules/ecommerce'

const props = defineProps({
  category: {
    type: String,
    default: ''
  },
  subcategories: {
    type: Array,
    default: () => []
  }
})

const store = useEcommerceStore()

// Obtener categorías principales (las que no tienen padre)
const mainCategories = computed(() => {
  if (!store.categoriesData) return []
  return store.categoriesData.filter(cat => !cat.parent)
})

// Verificar si una categoría está activa
const isActive = (slug) => {
  return props.category === slug
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style> 