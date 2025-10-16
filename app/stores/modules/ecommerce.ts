import { defineStore } from 'pinia'
import { toast } from 'vue-sonner'
import type { Category, Product, ModifierGroup } from '@/types/modules/ecommerce/catalog'
import type { Pack } from '@/types/modules/ecommerce/pack'

// URL base de la API
const API_BASE_URL = 'https://cloud.unfiniti.solutions/api'

interface TableData<T> {
    data: T[]
    meta: {
        total: number
        pageSize: number
        pageIndex: number
        pageCount: number
    }
}

interface TableRow {
    _id: string
    name: string
    category?: string
    price?: number
    stock?: number
    status?: 'active' | 'inactive'
    createdAt: string
    [key: string]: any
}

interface CartItem {
    _id: string
    product: Product
    quantity: number
    selectedModifiers?: Record<string, any>
    totalPrice: number
}

interface TableState {
    data: TableRow[]
    meta: {
        total: number
        pageSize: number
        pageIndex: number
        pageCount: number
    }
    loading: boolean
    loadingData: boolean
    searchTerm: string
    sortConfig: {
        field: string
        order: 'asc' | 'desc' | null
    }
    filters: Record<string, any[]>
    pagination: {
        pageIndex: number
        pageSize: number
    }
}

interface Order {
    _id: string
    orderNumber: string
    orderAt: string
    status: string
    totals: {
        total: number
    }
    items: Array<{
        name: string
        quantity: number
        price: number
    }>
}

interface CheckoutData {
    firstName: string
    lastName: string
    email: string
    phonePrefix: string
    phone: string
    shippingMethod: 'delivery' | 'pickup'
    address?: string
    city?: string
    postalCode?: string
    pickupLocation?: string
    paymentMethod: 'card' | 'cash'
    items: CartItem[]
    subtotal: number
    shipping: number
    total: number
    status: 'pending' | 'completed' | 'cancelled'
    paymentStatus: 'pending' | 'paid' | 'failed'
}

interface EcommerceState {
    products: {
        data: Product[]
        meta: {
            total: number
            pageSize: number
            pageIndex: number
            pageCount: number
        }
        loading: boolean
        searchTerm: string
        sortConfig: {
            field: string
            order: 'asc' | 'desc' | null
        }
        filters: Record<string, any[]>
        pagination: {
            pageIndex: number
            pageSize: number
        }
    }
    packs: {
        data: Pack[]
        meta: {
            total: number
            pageSize: number
            pageIndex: number
            pageCount: number
        }
        loading: boolean
        searchTerm: string
        sortConfig: {
            field: string
            order: 'asc' | 'desc' | null
        }
        filters: Record<string, any[]>
        pagination: {
            pageIndex: number
            pageSize: number
        }
    }
    categories: {
        data: Category[]
        meta: {
            total: number
            pageSize: number
            pageIndex: number
            pageCount: number
        }
        loading: boolean
        searchTerm: string
        sortConfig: {
            field: string
            order: 'asc' | 'desc' | null
        }
        filters: Record<string, any[]>
        pagination: {
            pageIndex: number
            pageSize: number
        }
    }
    modifierGroups: {
        data: ModifierGroup[]
        meta: {
            total: number
            pageSize: number
            pageIndex: number
            pageCount: number
        }
        loading: boolean
        searchTerm: string
        sortConfig: {
            field: string
            order: 'asc' | 'desc' | null
        }
        filters: Record<string, any[]>
        pagination: {
            pageIndex: number
            pageSize: number
        }
    }
    loading: boolean
    error: string | null
    searchTimeout: NodeJS.Timeout | null
    specifications: {
        keys: {
            data: Array<{key: string, count: number}>
            loading: boolean
        }
        values: {
            data: Array<{key: string, value: string, count: number}>
            loading: boolean
        }
    }
    _isResetting: boolean
    orders: {
        data: Order[]
        loading: boolean
        error: string | null
    }
    cart: {
        items: CartItem[]
        total: number
        loading: boolean
        error: string | null
    }
}

export const useEcommerceStore = defineStore('ecommerce', {
    state: (): EcommerceState => ({
        products: {
            data: [],
            meta: {
                total: 0,
                pageSize: 25,
                pageIndex: 0,
                pageCount: 0
            },
            loading: false,
            searchTerm: '',
            sortConfig: {
                field: 'createdAt',
                order: 'desc'
            },
            filters: {},
            pagination: {
                pageIndex: 0,
                pageSize: 25
            }
        },
        packs: {
            data: [],
            meta: {
                total: 0,
                pageSize: 25,
                pageIndex: 0,
                pageCount: 0
            },
            loading: false,
            searchTerm: '',
            sortConfig: {
                field: 'createdAt',
                order: 'desc'
            },
            filters: {},
            pagination: {
                pageIndex: 0,
                pageSize: 25
            }
        },
        categories: {
            data: [],
            meta: {
                total: 0,
                pageSize: 25,
                pageIndex: 0,
                pageCount: 0
            },
            loading: false,
            searchTerm: '',
            sortConfig: {
                field: '',
                order: null
            },
            filters: {},
            pagination: {
                pageIndex: 0,
                pageSize: 25
            }
        },
        modifierGroups: {
            data: [],
            meta: {
                total: 0,
                pageSize: 25,
                pageIndex: 0,
                pageCount: 0
            },
            loading: false,
            searchTerm: '',
            sortConfig: {
                field: 'name',
                order: 'asc'
            },
            filters: {},
            pagination: {
                pageIndex: 0,
                pageSize: 25
            }
        },
        loading: false,
        error: null,
        searchTimeout: null as NodeJS.Timeout | null,
        specifications: {
            keys: {
                data: [],
                loading: false
            },
            values: {
                data: [],
                loading: false
            }
        },
        _isResetting: false,
        orders: {
            data: [],
            loading: false,
            error: null
        },
        cart: {
            items: [],
            total: 0,
            loading: false,
            error: null
        }
    }),

    getters: {
        productsData: (state) => state.products.data,
        productsMeta: (state) => state.products.meta,
        productsLoading: (state) => state.products.loading,

        packsData: (state) => state.packs.data,
        packsMeta: (state) => state.packs.meta,
        packsLoading: (state) => state.packs.loading,

        categoriesData: (state) => state.categories.data,
        categoriesMeta: (state) => state.categories.meta,
        categoriesLoading: (state) => state.categories.loading,

        modifierGroupsData: (state) => state.modifierGroups.data,
        modifierGroupsMeta: (state) => state.modifierGroups.meta,
        modifierGroupsLoading: (state) => state.modifierGroups.loading,

        isLoading: (state) => state.loading,
        hasError: (state) => !!state.error,
        errorMessage: (state) => state.error,

        specificationKeys: (state) => state.specifications.keys.data,
        specificationKeysLoading: (state) => state.specifications.keys.loading,
        specificationValues: (state) => state.specifications.values.data,
        specificationValuesLoading: (state) => state.specifications.values.loading,

        clientOrders: (state) => state.orders.data,
        clientOrdersLoading: (state) => state.orders.loading,
        clientOrdersError: (state) => state.orders.error,

        // Getters del carrito
        cartItems: (state) => state.cart.items,
        cartTotal: (state) => state.cart.total,
        cartQuantity: (state) => state.cart.items.reduce((total, item) => total + item.quantity, 0),
        cartIsEmpty: (state) => state.cart.items.length === 0,
        cartIsLoading: (state) => state.cart.loading,
        cartError: (state) => state.cart.error,
    },

    actions: {
        // Función auxiliar para obtener el slug de la organización
        getOrganizationSlug() {
            const slug = useRuntimeConfig().public.organizationSlug
            if (!slug) {
                console.warn('No hay organización seleccionada, esperando a que se cargue...')
                return null
            }
            return slug
        },

        // Products
        async fetchProducts() {
            try {
                this.products.loading = true
                const organizationSlug = this.getOrganizationSlug()
                
                if (!organizationSlug) {
                    console.warn('No se pudo obtener el slug de la organización, saltando fetchProducts')
                    return
                }

                const params = new URLSearchParams({
                    pageSize: this.products.pagination.pageSize.toString(),
                    pageIndex: this.products.pagination.pageIndex.toString(),
                    lang: organizationSlug
                })

                if (this.products.searchTerm) {
                    params.append('search', this.products.searchTerm)
                }

                if (this.products.sortConfig.field && this.products.sortConfig.order) {
                    params.append('sortField', this.products.sortConfig.field)
                    params.append('sortOrder', this.products.sortConfig.order)
                }

                if (Object.keys(this.products.filters).length > 0) {
                    params.append('filters', JSON.stringify(this.products.filters))
                }

                const response = await $fetch<TableData<Product>>(
                    `${API_BASE_URL}/${organizationSlug}/ecommerce/catalog/products?${params.toString()}`
                )
                console.log('Ecommerce Store - Respuesta de la API:', response)
                console.log('Ecommerce Store - Primer producto:', response.data[0])
                console.log('Ecommerce Store - URL de la API:', `${API_BASE_URL}/${organizationSlug}/ecommerce/catalog/products?${params.toString()}`)

                this.products.data = response.data
                this.products.meta = response.meta
            } catch (error) {
                console.error('Error al obtener los productos:', error)
                if ((error as any)?.response?.status === 404) {
                    this.products.data = []
                    this.products.meta = {
                        total: 0,
                        pageSize: this.products.pagination.pageSize,
                        pageIndex: 0,
                        pageCount: 0
                    }
                    return
                }
                toast.error('Error', {
                    description: 'No se pudieron cargar los productos'
                })
            } finally {
                this.products.loading = false
            }
        },

        async getProduct(id: string) {
            try {
                const response = await $fetch<Product>(
                    `${API_BASE_URL}/${this.getOrganizationSlug()}/ecommerce/catalog/products/${id}`
                )
                return response
            } catch (error) {
                console.error('Error al obtener el producto:', error)
                toast.error('Error', {
                    description: 'No se pudo obtener el producto'
                })
                throw error
            }
        },

        async getRelatedProducts(productId: string, limit: number = 8) {
            try {
                const product = await this.getProduct(productId)
                if (!product) return []

                // Obtener productos de la misma categoría
                const params = new URLSearchParams({
                    pageSize: '100',
                    pageIndex: '0'
                })

                if (product.category_level_2) {
                    params.append('filters', JSON.stringify({
                        category_level_2: [product.category_level_2]
                    }))
                } else if (product.category_level_1) {
                    params.append('filters', JSON.stringify({
                        category_level_1: [product.category_level_1]
                    }))
                }

                const response = await $fetch<TableData<Product>>(
                    `${API_BASE_URL}/${this.getOrganizationSlug()}/ecommerce/catalog/products?${params.toString()}`
                )

                // Filtrar el producto actual y limitar la cantidad
                return response.data
                    .filter(p => p._id !== productId)
                    .slice(0, limit)
            } catch (error) {
                console.error('Error al obtener productos relacionados:', error)
                toast.error('Error', {
                    description: 'No se pudieron cargar los productos relacionados'
                })
                return []
            }
        },

        async createProduct(product: Partial<Product>) {
            try {
                const response = await $fetch<Product>(
                    `${API_BASE_URL}/${this.getOrganizationSlug()}/ecommerce/catalog/products`,
                    {
                        method: 'post',
                        body: product
                    }
                )
                toast.success('Éxito', {
                    description: 'Producto creado correctamente'
                })
                await this.fetchProducts()
                return response
            } catch (error: any) {
                console.error('Error al crear el producto:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo crear el producto'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo crear el producto'
                    })
                }
                throw error
            }
        },

        async updateProduct(id: string, product: Partial<Product>) {
            try {
                const response = await $fetch<Product>(
                    `${API_BASE_URL}/${this.getOrganizationSlug()}/ecommerce/catalog/products/${id}`,
                    {
                        method: 'put',
                        body: product
                    }
                )
                toast.success('Éxito', {
                    description: 'Producto actualizado correctamente'
                })
                await this.fetchProducts()
                return response
            } catch (error: any) {
                console.error('Error al actualizar el producto:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo actualizar el producto'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo actualizar el producto'
                    })
                }
                throw error
            }
        },

        async deleteProduct(id: string) {
            try {
                await $fetch(
                    `${API_BASE_URL}/${this.getOrganizationSlug()}/ecommerce/catalog/products/${id}`,
                    {
                        method: 'delete'
                    }
                )
                toast.success('Éxito', {
                    description: 'Producto eliminado correctamente'
                })
                await this.fetchProducts()
            } catch (error: any) {
                console.error('Error al eliminar el producto:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo eliminar el producto'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo eliminar el producto'
                    })
                }
                throw error
            }
        },

        // Categories
        async fetchCategories() {
            try {
                this.categories.loading = true
                
                const params = new URLSearchParams({
                    pageSize: '1000',
                    pageIndex: '0',
                    sortField: 'order',
                    sortOrder: 'asc'
                })

                if (this.categories.searchTerm) {
                    params.append('search', this.categories.searchTerm)
                }

                console.log('Fetching categories with params:', Object.fromEntries(params))

                const response = await $fetch<TableData<Category>>(
                    `${API_BASE_URL}/${this.getOrganizationSlug()}/ecommerce/catalog/categories?${params.toString()}`
                )

                console.log('Categories fetched:', {
                    total: response.data.length,
                    categories: response.data.map(cat => ({
                        id: cat._id,
                        name: cat.name,
                        parent: cat.parent,
                        level: cat.level
                    }))
                })

                this.categories.data = response.data
                this.categories.meta = response.meta
            } catch (error) {
                console.error('Error al obtener las categorías:', error)
                toast.error('Error', {
                    description: 'No se pudieron cargar las categorías'
                })
            } finally {
                this.categories.loading = false
            }
        },

        async getCategory(id: string) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<Category>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/categories/${id}`
                )
                return response
            } catch (error) {
                console.error('Error al obtener la categoría:', error)
                toast.error('Error', {
                    description: 'No se pudo obtener la categoría'
                })
                throw error
            }
        },

        async createCategory(category: Partial<Category>) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<Category>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/categories`,
                    {
                        method: 'post',
                        body: category
                    }
                )
                toast.success('Éxito', {
                    description: 'Categoría creada correctamente'
                })
                await this.fetchCategories()
                return response
            } catch (error: any) {
                console.error('Error al crear la categoría:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo crear la categoría'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo crear la categoría'
                    })
                }
                throw error
            }
        },

        async updateCategory(id: string, category: Partial<Category>) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<Category>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/categories/${id}`,
                    {
                        method: 'put',
                        body: category
                    }
                )
                toast.success('Éxito', {
                    description: 'Categoría actualizada correctamente'
                })
                await this.fetchCategories()
                return response
            } catch (error: any) {
                console.error('Error al actualizar la categoría:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo actualizar la categoría'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo actualizar la categoría'
                    })
                }
                throw error
            }
        },

        async moveCategoryOrder(categoryId: string, direction: 'up' | 'down', parentId?: string) {
            const organizationStore = useOrganizationStore()
            try {
                console.log('Moviendo categoría:', { categoryId, direction, parentId })
                await $fetch(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/categories/${categoryId}/move`,
                    {
                        method: 'put',
                        body: {
                            direction,
                            parentId
                        }
                    }
                )
                toast.success('Éxito', {
                    description: 'Orden actualizado correctamente'
                })
                await this.fetchCategories()
            } catch (error: any) {
                console.error('Error al reordenar la categoría:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo reordenar la categoría'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo reordenar la categoría'
                    })
                }
                throw error
            }
        },

        async deleteCategory(id: string) {
            const organizationStore = useOrganizationStore()
            try {
                await $fetch(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/categories/${id}`,
                    {
                        method: 'delete'
                    }
                )
                toast.success('Éxito', {
                    description: 'Categoría eliminada correctamente'
                })
                await this.fetchCategories()
            } catch (error: any) {
                console.error('Error al eliminar la categoría:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo eliminar la categoría'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo eliminar la categoría'
                    })
                }
                throw error
            }
        },

        // Modifier Groups
        async fetchModifierGroups() {
            try {
                this.modifierGroups.loading = true
                const organizationStore = useOrganizationStore()
                
                const params = new URLSearchParams({
                    pageSize: this.modifierGroups.pagination.pageSize.toString(),
                    pageIndex: this.modifierGroups.pagination.pageIndex.toString(),
                    lang: organizationStore.currentOrganization?.languages?.[0] || 'es'
                })

                if (this.modifierGroups.searchTerm) {
                    params.append('search', this.modifierGroups.searchTerm)
                }

                if (this.modifierGroups.sortConfig.field && this.modifierGroups.sortConfig.order) {
                    params.append('sortField', this.modifierGroups.sortConfig.field)
                    params.append('sortOrder', this.modifierGroups.sortConfig.order)
                }

                if (Object.keys(this.modifierGroups.filters).length > 0) {
                    params.append('filters', JSON.stringify(this.modifierGroups.filters))
                }

                const response = await $fetch<TableData<ModifierGroup>>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/modifier-groups?${params.toString()}`
                )

                this.modifierGroups.data = response.data.map((item: ModifierGroup) => ({
                    ...item,
                    modifiersCount: item.modifiers?.length || 0
                }))
                this.modifierGroups.meta = response.meta
            } catch (error) {
                console.error('Error al cargar los grupos de modificadores:', error)
                if ((error as any)?.response?.status === 404) {
                    this.modifierGroups.data = []
                    this.modifierGroups.meta = {
                        total: 0,
                        pageSize: this.modifierGroups.pagination.pageSize,
                        pageIndex: 0,
                        pageCount: 0
                    }
                    return
                }
                toast.error('Error', {
                    description: 'No se pudieron cargar los grupos de modificadores'
                })
            } finally {
                this.modifierGroups.loading = false
            }
        },

        async getModifierGroup(id: string) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<ModifierGroup>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/modifier-groups/${id}`
                )
                return response
            } catch (error) {
                console.error('Error al obtener el grupo de modificadores:', error)
                toast.error('Error', {
                    description: 'No se pudo obtener el grupo de modificadores'
                })
                throw error
            }
        },

        async createModifierGroup(group: Partial<ModifierGroup>) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<ModifierGroup>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/modifier-groups`,
                    {
                        method: 'post',
                        body: group
                    }
                )
                toast.success('Éxito', {
                    description: 'Grupo de modificadores creado correctamente'
                })
                await this.fetchModifierGroups()
                return response
            } catch (error: any) {
                console.error('Error al crear el grupo de modificadores:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo crear el grupo de modificadores'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo crear el grupo de modificadores'
                    })
                }
                throw error
            }
        },

        async updateModifierGroup(id: string, group: Partial<ModifierGroup>, syncProducts: boolean = true) {
            const organizationStore = useOrganizationStore()
            try {
                console.log('🔄 Iniciando actualización del grupo de modificadores:', { id, group, syncProducts })
                
                // 1. Obtener el grupo actual para mantener los IDs
                const currentGroup = await this.getModifierGroup(id)
                if (!currentGroup) {
                    throw new Error('Grupo de modificadores no encontrado')
                }

                // Asegurar que los modificadores mantienen sus IDs
                const updatedModifiers = group.modifiers?.map(modifier => {
                    // Buscar el modificador existente por ID o nombre
                    const existingModifier = currentGroup.modifiers?.find(
                        m => m._id === modifier._id || m.name?.es === modifier.name?.es
                    )

                    return {
                        ...modifier,
                        _id: existingModifier?._id || this.generateId()
                    }
                })

                // 1. Actualizar el grupo
                const response = await $fetch<ModifierGroup>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/modifier-groups/${id}`,
                    {
                        method: 'PUT',
                        body: {
                            ...group,
                            modifiers: updatedModifiers
                        }
                    }
                )
                console.log('✅ Grupo actualizado correctamente')

                // 2. Sincronizar con productos si se solicita
                if (syncProducts && response) {
                    console.log('🔄 Iniciando sincronización con productos...')
                    const syncResponse = await $fetch(
                        `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/modifier-groups/${id}/sync`,
                        {
                            method: 'PUT',
                            body: {
                                ...response,
                                modifiers: updatedModifiers || response.modifiers || []
                            }
                        }
                    )
                    console.log('✅ Sincronización completada:', syncResponse)
                    toast.success('Éxito', {
                        description: 'Grupo de modificadores actualizado y sincronizado correctamente'
                    })
                } else {
                    toast.success('Éxito', {
                        description: 'Grupo de modificadores actualizado correctamente'
                    })
                }

                await this.fetchModifierGroups()
                return response
            } catch (error: any) {
                console.error('❌ Error al actualizar el grupo de modificadores:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo actualizar el grupo de modificadores'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo actualizar el grupo de modificadores'
                    })
                }
                throw error
            }
        },

        async deleteModifierGroup(id: string) {
            const organizationStore = useOrganizationStore()
            try {
                await $fetch(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/modifier-groups/${id}`,
                    {
                        method: 'delete'
                    }
                )
                toast.success('Éxito', {
                    description: 'Grupo de modificadores eliminado correctamente'
                })
                await this.fetchModifierGroups()
            } catch (error: any) {
                console.error('Error al eliminar el grupo de modificadores:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo eliminar el grupo de modificadores'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo eliminar el grupo de modificadores'
                    })
                }
                throw error
            }
        },

        // Packs
        async fetchPacks() {
            try {
                this.packs.loading = true
                const organizationStore = useOrganizationStore()
                
                const params = new URLSearchParams({
                    pageSize: this.packs.pagination.pageSize.toString(),
                    pageIndex: this.packs.pagination.pageIndex.toString(),
                    lang: organizationStore.currentOrganization?.languages?.[0] || 'es'
                })

                if (this.packs.searchTerm) {
                    params.append('search', this.packs.searchTerm)
                }

                if (this.packs.sortConfig.field && this.packs.sortConfig.order) {
                    params.append('sortField', this.packs.sortConfig.field)
                    params.append('sortOrder', this.packs.sortConfig.order)
                }

                if (Object.keys(this.packs.filters).length > 0) {
                    params.append('filters', JSON.stringify(this.packs.filters))
                }

                const response = await $fetch<TableData<Pack>>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/packs?${params.toString()}`
                )

                this.packs.data = response.data
                this.packs.meta = response.meta
            } catch (error) {
                console.error('Error al obtener los packs:', error)
                if ((error as any)?.response?.status === 404) {
                    this.packs.data = []
                    this.packs.meta = {
                        total: 0,
                        pageSize: this.packs.pagination.pageSize,
                        pageIndex: 0,
                        pageCount: 0
                    }
                    return
                }
                toast.error('Error', {
                    description: 'No se pudieron cargar los packs'
                })
            } finally {
                this.packs.loading = false
            }
        },

        async getPack(id: string) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<Pack>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/packs/${id}`
                )
                return response
            } catch (error) {
                console.error('Error al obtener el pack:', error)
                toast.error('Error', {
                    description: 'No se pudo obtener el pack'
                })
                throw error
            }
        },

        async createPack(pack: Partial<Pack>) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<Pack>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/packs`,
                    {
                        method: 'post',
                        body: pack
                    }
                )
                toast.success('Éxito', {
                    description: 'Pack creado correctamente'
                })
                await this.fetchPacks()
                return response
            } catch (error: any) {
                console.error('Error al crear el pack:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo crear el pack'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo crear el pack'
                    })
                }
                throw error
            }
        },

        async updatePack(id: string, pack: Partial<Pack>) {
            const organizationStore = useOrganizationStore()
            try {
                const response = await $fetch<Pack>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/packs/${id}`,
                    {
                        method: 'put',
                        body: pack
                    }
                )
                toast.success('Éxito', {
                    description: 'Pack actualizado correctamente'
                })
                await this.fetchPacks()
                return response
            } catch (error: any) {
                console.error('Error al actualizar el pack:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo actualizar el pack'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo actualizar el pack'
                    })
                }
                throw error
            }
        },

        async deletePack(id: string) {
            const organizationStore = useOrganizationStore()
            try {
                await $fetch(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/packs/${id}`,
                    {
                        method: 'delete'
                    }
                )
                toast.success('Éxito', {
                    description: 'Pack eliminado correctamente'
                })
                await this.fetchPacks()
            } catch (error: any) {
                console.error('Error al eliminar el pack:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo eliminar el pack'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo eliminar el pack'
                    })
                }
                throw error
            }
        },

        async movePackOrder(packId: string, direction: 'up' | 'down', parentId?: string) {
            const organizationStore = useOrganizationStore()
            try {
                console.log('Moviendo pack:', { packId, direction, parentId })
                await $fetch(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/packs/${packId}/move`,
                    {
                        method: 'put',
                        body: {
                            direction,
                            parentId
                        }
                    }
                )
                toast.success('Éxito', {
                    description: 'Orden actualizado correctamente'
                })
                await this.fetchPacks()
            } catch (error: any) {
                console.error('Error al reordenar el pack:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudo reordenar el pack'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudo reordenar el pack'
                    })
                }
                throw error
            }
        },

        // Utility functions for packs
        setPacksSearch(search: string) {
            if (this.searchTimeout) {
                clearTimeout(this.searchTimeout)
                this.searchTimeout = null
            }

            this.packs.searchTerm = search.trim()
            this.packs.loading = true

            this.searchTimeout = setTimeout(async () => {
                this.packs.pagination.pageIndex = 0
                try {
                    await this.fetchPacks()
                } finally {
                    this.packs.loading = false
                }
            }, 500)
        },

        setPacksSort(field: string, order: 'asc' | 'desc' | null) {
            this.packs.sortConfig = { field, order }
            this.packs.loading = true
            this.fetchPacks().finally(() => {
                this.packs.loading = false
            })
        },

        setPacksFilters(filters: Record<string, any[]>) {
            this.packs.filters = filters
            this.packs.pagination.pageIndex = 0
            this.packs.loading = true
            this.fetchPacks().finally(() => {
                this.packs.loading = false
            })
        },

        setPacksPagination(pagination: { pageIndex: number, pageSize: number }) {
            this.packs.pagination = pagination
            this.packs.loading = true
            this.fetchPacks().finally(() => {
                this.packs.loading = false
            })
        },

        async handlePacksReset() {
            this._isResetting = true
            this.packs.loading = true

            try {
                this.packs.searchTerm = ''
                this.packs.sortConfig = {
                    field: 'createdAt',
                    order: 'desc'
                }
                this.packs.filters = {}
                this.packs.pagination = {
                    pageIndex: 0,
                    pageSize: 25
                }

                await this.fetchPacks()
            } finally {
                this.packs.loading = false
                this._isResetting = false
            }
        },

        // Utility functions
        setProductsSearch(search: string) {
            if (this.searchTimeout) {
                clearTimeout(this.searchTimeout)
                this.searchTimeout = null
            }

            this.products.searchTerm = search.trim()
            this.products.loading = true

            this.searchTimeout = setTimeout(async () => {
                this.products.pagination.pageIndex = 0
                try {
                    await this.fetchProducts()
                } finally {
                    this.products.loading = false
                }
            }, 500)
        },

        // Función para buscar productos (para la página de búsqueda)
        async searchProducts(query: string) {
            try {
                this.products.loading = true
                const organizationSlug = this.getOrganizationSlug()
                
                if (!organizationSlug) {
                    console.warn('No se pudo obtener el slug de la organización, saltando searchProducts')
                    return []
                }

                // Resetear configuración de búsqueda
                this.products.searchTerm = query.trim()
                this.products.pagination.pageIndex = 0
                this.products.sortConfig = {
                    field: 'createdAt',
                    order: 'desc'
                }
                this.products.filters = {}

                // Realizar la búsqueda
                await this.fetchProducts()
                return this.products.data
            } catch (error) {
                console.error('Error al buscar productos:', error)
                return []
            } finally {
                this.products.loading = false
            }
        },

        setProductsSort(field: string, order: 'asc' | 'desc' | null) {
            this.products.sortConfig = { field, order }
            this.products.loading = true
            this.fetchProducts().finally(() => {
                this.products.loading = false
            })
        },

        setProductsFilters(filters: Record<string, any[]>) {
            this.products.filters = filters
            this.products.pagination.pageIndex = 0
            this.products.loading = true
            this.fetchProducts().finally(() => {
                this.products.loading = false
            })
        },

        setProductsPagination(pagination: { pageIndex: number, pageSize: number }) {
            this.products.pagination = pagination
            this.products.loading = true
            this.fetchProducts().finally(() => {
                this.products.loading = false
            })
        },

        setCategoriesSearch(value: string) {
            this.categories.searchTerm = value
            this.categories.pagination.pageIndex = 0
        },

        setCategoriesSort(field: string, order: 'asc' | 'desc' | null) {
            this.categories.sortConfig = { field, order }
        },

        setCategoriesFilters(filters: Record<string, any[]>) {
            this.categories.filters = filters
            this.categories.pagination.pageIndex = 0
        },

        setCategoriesPagination(pagination: { pageIndex: number, pageSize: number }) {
            this.categories.pagination = pagination
        },

        setModifierGroupsSearch(search: string) {
            if (this.searchTimeout) {
                clearTimeout(this.searchTimeout)
                this.searchTimeout = null
            }

            this.modifierGroups.searchTerm = search.trim()
            this.modifierGroups.loading = true

            this.searchTimeout = setTimeout(async () => {
                this.modifierGroups.pagination.pageIndex = 0
                try {
                    await this.fetchModifierGroups()
                } finally {
                    this.modifierGroups.loading = false
                }
            }, 500)
        },

        setModifierGroupsSort(field: string, order: 'asc' | 'desc' | null) {
            this.modifierGroups.sortConfig = { field, order }
            this.modifierGroups.loading = true
            this.fetchModifierGroups().finally(() => {
                this.modifierGroups.loading = false
            })
        },

        setModifierGroupsFilters(filters: Record<string, any[]>) {
            this.modifierGroups.filters = filters
            this.modifierGroups.pagination.pageIndex = 0
        },

        setModifierGroupsPagination(pagination: { pageIndex: number, pageSize: number }) {
            this.modifierGroups.pagination = pagination
        },

        resetState(type: 'products' | 'categories' | 'modifierGroups') {
            const defaultState = {
                data: [],
                meta: {
                    total: 0,
                    pageSize: 25,
                    pageIndex: 0,
                    pageCount: 0
                },
                loading: false,
                searchTerm: '',
                sortConfig: {
                    field: '',
                    order: null
                },
                filters: {},
                pagination: {
                    pageIndex: 0,
                    pageSize: 25
                }
            }

            switch (type) {
                case 'products':
                    this.products = { ...defaultState }
                    break
                case 'categories':
                    this.categories = { ...defaultState }
                    break
                case 'modifierGroups':
                    this.modifierGroups = { ...defaultState }
                    break
            }
        },

        async loadSampleData(type: string) {
            this.loading = true
            const organizationStore = useOrganizationStore()
            
            try {
                await $fetch(`${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/sample-data/${type}`, {
                    method: 'get'
                })
                toast.success('Éxito', {
                    description: 'Datos de ejemplo cargados correctamente'
                })
                switch (type) {
                    case 'products':
                        await this.fetchProducts()
                        break
                    case 'categories':
                        await this.fetchCategories()
                        break
                    case 'modifier-groups':
                        await this.fetchModifierGroups()
                        break
                }
            } catch (error) {
                console.error('Error al cargar datos de ejemplo:', error)
                toast.error('Error', {
                    description: 'No se pudieron cargar los datos de ejemplo'
                })
            } finally {
                this.loading = false
            }
        },

        async handleProductsReset() {
            this._isResetting = true
            this.products.loading = true

            try {
                this.products.searchTerm = ''
                this.products.sortConfig = {
                    field: 'createdAt',
                    order: 'desc'
                }
                this.products.filters = {}
                this.products.pagination = {
                    pageIndex: 0,
                    pageSize: 25
                }

                await this.fetchProducts()
            } finally {
                this.products.loading = false
                this._isResetting = false
            }
        },

        async handleModifierGroupsReset() {
            this._isResetting = true
            this.modifierGroups.loading = true

            try {
                this.modifierGroups.searchTerm = ''
                this.modifierGroups.sortConfig = {
                    field: 'name',
                    order: 'asc'
                }
                this.modifierGroups.filters = {}
                this.modifierGroups.pagination = {
                    pageIndex: 0,
                    pageSize: 25
                }

                await this.fetchModifierGroups()
            } finally {
                this.modifierGroups.loading = false
                this._isResetting = false
            }
        },

        // Función para generar IDs únicos
        generateId() {
            const timestamp = Date.now().toString(16);
            const randomPart = Math.random().toString(16).substring(2, 8);
            return `${timestamp}${randomPart}`;
        },

        async bulkDeleteProducts(ids: string[]) {
            const organizationStore = useOrganizationStore()
            try {
                await $fetch(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/products/bulk-delete`,
                    {
                        method: 'post',
                        body: { ids }
                    }
                )
                toast.success('Éxito', {
                    description: `${ids.length} productos eliminados correctamente`
                })
                await this.fetchProducts()
            } catch (error: any) {
                console.error('Error al eliminar productos en masa:', error)
                if (error.response) {
                    toast.error('Error', {
                        description: error.response._data?.message || 'No se pudieron eliminar los productos'
                    })
                } else {
                    toast.error('Error', {
                        description: 'No se pudieron eliminar los productos'
                    })
                }
                throw error
            }
        },

        // Especificaciones para autocompletado
        async fetchSpecificationKeys(searchTerm: string = '') {
            try {
                this.specifications.keys.loading = true
                const organizationStore = useOrganizationStore()
                
                const params = new URLSearchParams({
                    field: 'key'
                })

                if (searchTerm) {
                    params.append('search', searchTerm)
                }

                const response = await $fetch<{data: Array<{key: string, count: number}>}>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/products/specifications?${params.toString()}`
                )

                this.specifications.keys.data = response.data
                return response.data
            } catch (error) {
                console.error('Error al obtener las claves de especificaciones:', error)
                toast.error('Error', {
                    description: 'No se pudieron cargar las claves de especificaciones'
                })
                return []
            } finally {
                this.specifications.keys.loading = false
            }
        },

        async fetchSpecificationValues(key: string, searchTerm: string = '') {
            try {
                this.specifications.values.loading = true
                const organizationStore = useOrganizationStore()
                
                const params = new URLSearchParams({
                    field: 'value',
                    key: key
                })

                if (searchTerm) {
                    params.append('search', searchTerm)
                }

                const response = await $fetch<{data: Array<{key: string, value: string, count: number}>}>(
                    `${API_BASE_URL}/${organizationStore.currentOrganization?.slug}/ecommerce/catalog/products/specifications?${params.toString()}`
                )

                this.specifications.values.data = response.data
                return response.data
            } catch (error) {
                console.error('Error al obtener los valores de especificaciones:', error)
                toast.error('Error', {
                    description: 'No se pudieron cargar los valores de especificaciones'
                })
                return []
            } finally {
                this.specifications.values.loading = false
            }
        },

        async fetchClientOrders(clientId: string) {
            try {
                this.orders.loading = true
                this.orders.error = null
                
                const response = await $fetch<{ data: Order[] }>(
                    `${API_BASE_URL}/${this.getOrganizationSlug()}/ecommerce/orders/client/${clientId}`
                )
                
                this.orders.data = response.data
                return response.data
            } catch (error: any) {
                console.error('Error al obtener los pedidos del cliente:', error)
                this.orders.error = error?.data?.message || 'Error al cargar los pedidos'
                toast.error('Error', {
                    description: 'No se pudieron cargar tus pedidos'
                })
                return []
            } finally {
                this.orders.loading = false
            }
        },

        async getOrder(orderId: string) {
            try {
                const organizationSlug = this.getOrganizationSlug()
                if (!organizationSlug) {
                    throw new Error('No se pudo obtener el slug de la organización')
                }

                const response = await $fetch(`${API_BASE_URL}/${organizationSlug}/ecommerce/orders/${orderId}`)
                return response
            } catch (error: any) {
                console.error('Error al obtener el pedido:', error)
                throw new Error(error?.data?.message || 'Error al obtener el pedido')
            }
        },

        // Métodos del carrito de compras
        async addToCart({ product, quantity = 1, selectedModifiers = null }) {
            try {
                this.cart.loading = true
                this.cart.error = null

                // Validar que el producto esté disponible
                const onlineLocation = product.locations?.find((loc: any) => loc.location === "Tienda Online" && loc.active === true)
                if (!onlineLocation?.active || !onlineLocation?.availability?.isAlwaysAvailable) {
                    throw new Error('El producto no está disponible para compra online')
                }

                // Calcular precio unitario (considerando ofertas si existen)
                const originalPrice = onlineLocation.price || 0
                let finalPrice = originalPrice

                // Aplicar descuento si hay una oferta activa
                if (product.offers?.length) {
                    const now = new Date()
                    const activeOffer = product.offers.find((offer: any) => 
                        offer.active && 
                        new Date(offer.startDate) <= now &&
                        new Date(offer.endDate) >= now
                    )
                    
                    if (activeOffer) {
                        finalPrice = originalPrice - (originalPrice * activeOffer.percentage) / 100
                    }
                }

                // Añadir precio adicional de modificadores
                let modifierExtraPrice = 0
                if (selectedModifiers) {
                    // Si es un modificador de tipo printing (personalización)
                    if (selectedModifiers.type === 'printing' && selectedModifiers.totalPrice) {
                        modifierExtraPrice = selectedModifiers.totalPrice
                    } else {
                        // Para otros tipos de modificadores
                        Object.entries(selectedModifiers).forEach(([modId, selection]) => {
                            // Para selecciones de tipo single o color
                            if (selection && typeof selection === 'object' && 'priceIncrement' in selection) {
                                modifierExtraPrice += selection.priceIncrement || 0
                            }
                            // Para selecciones de tipo multiple
                            else if (Array.isArray(selection)) {
                                selection.forEach(option => {
                                    modifierExtraPrice += option.priceIncrement || 0
                                })
                            }
                            // Para selecciones de tipo quantity
                            else if (selection && typeof selection === 'object') {
                                Object.entries(selection).forEach(([optionId, qty]) => {
                                    const option = product.modifiers?.find((m: any) => m._id === modId)?.options?.find((o: any) => o._id === optionId)
                                    if (option && option.priceIncrement) {
                                        modifierExtraPrice += option.priceIncrement * (qty as number)
                                    }
                                })
                            }
                        })
                    }
                }

                // Precio total por unidad
                const unitPrice = finalPrice + modifierExtraPrice
                const totalPrice = unitPrice * quantity

                // Verificar si el producto ya está en el carrito
                const existingItemIndex = this.cart.items.findIndex(item => 
                    item.product._id === product._id && 
                    JSON.stringify(item.selectedModifiers) === JSON.stringify(selectedModifiers)
                )

                if (existingItemIndex !== -1) {
                    // Actualizar cantidad si ya existe
                    this.cart.items[existingItemIndex].quantity += quantity
                    this.cart.items[existingItemIndex].totalPrice = this.cart.items[existingItemIndex].quantity * unitPrice
                } else {
                    // Añadir nuevo item al carrito
                    this.cart.items.push({
                        _id: this.generateId(),
                        product,
                        quantity,
                        selectedModifiers,
                        totalPrice
                    })
                }

                // Actualizar el total del carrito
                this.calculateCartTotal()
                
                // Guardar carrito en localStorage
                this.saveCartToLocalStorage()

                toast.success('Éxito', {
                    description: 'Producto añadido al carrito'
                })
                
                return true
            } catch (error: any) {
                console.error('Error al añadir al carrito:', error)
                this.cart.error = error?.message || 'Error al añadir al carrito'
                toast.error('Error', {
                    description: error?.message || 'No se pudo añadir el producto al carrito'
                })
                return false
            } finally {
                this.cart.loading = false
            }
        },

        removeFromCart(itemId: string) {
            try {
                this.cart.loading = true
                const index = this.cart.items.findIndex(item => item._id === itemId)
                
                if (index !== -1) {
                    this.cart.items.splice(index, 1)
                    this.calculateCartTotal()
                    this.saveCartToLocalStorage()
                    toast.success('Éxito', {
                        description: 'Producto eliminado del carrito'
                    })
                }
            } catch (error: any) {
                console.error('Error al eliminar del carrito:', error)
                this.cart.error = error?.message || 'Error al eliminar del carrito'
                toast.error('Error', {
                    description: 'No se pudo eliminar el producto del carrito'
                })
            } finally {
                this.cart.loading = false
            }
        },

        updateCartItem(itemId: string, quantity: number) {
            try {
                this.cart.loading = true
                const index = this.cart.items.findIndex(item => item._id === itemId)
                
                if (index !== -1) {
                    if (quantity <= 0) {
                        // Si la cantidad es 0 o negativa, eliminar el producto
                        this.cart.items.splice(index, 1)
                    } else {
                        // Actualizar cantidad
                        this.cart.items[index].quantity = quantity
                        
                        // Recalcular precio total del item
                        const item = this.cart.items[index]
                        const onlineLocation = item.product.locations?.find((loc: any) => loc.location === "Tienda Online")
                        const basePrice = onlineLocation?.price || 0
                        
                        // Verificar si hay precio adicional por modificadores
                        let modifierExtraPrice = 0
                        if (item.selectedModifiers) {
                            if (item.selectedModifiers.type === 'printing' && item.selectedModifiers.totalPrice) {
                                modifierExtraPrice = item.selectedModifiers.totalPrice
                            } else {
                                // Aquí iría la lógica para calcular precios de otros tipos de modificadores
                                // similar a lo que hicimos en addToCart
                            }
                        }
                        
                        // Actualizar precio total
                        this.cart.items[index].totalPrice = (basePrice + modifierExtraPrice) * quantity
                    }
                    
                    this.calculateCartTotal()
                    this.saveCartToLocalStorage()
                }
            } catch (error: any) {
                console.error('Error al actualizar el carrito:', error)
                this.cart.error = error?.message || 'Error al actualizar el carrito'
                toast.error('Error', {
                    description: 'No se pudo actualizar el carrito'
                })
            } finally {
                this.cart.loading = false
            }
        },

        resetCart() {
            this.cart.items = []
            this.cart.total = 0
            this.cart.error = null
            this.saveCartToLocalStorage()
            toast.success('Éxito', {
                description: 'Carrito vaciado correctamente'
            })
        },

        calculateCartTotal() {
            // Calcular el total monetario
            this.cart.total = this.cart.items.reduce((total, item) => total + item.totalPrice, 0)
        },

        saveCartToLocalStorage() {
            if (import.meta.client) {
                localStorage.setItem('ecommerce-cart', JSON.stringify({
                    items: this.cart.items,
                    total: this.cart.total,
                    quantity: this.cartQuantity
                }))
            }
        },

        loadCartFromLocalStorage() {
            if (import.meta.client) {
                const savedCart = localStorage.getItem('ecommerce-cart')
                if (savedCart) {
                    try {
                        const cartData = JSON.parse(savedCart)
                        this.cart.items = cartData.items || []
                        this.cart.total = cartData.total || 0
                    } catch (error) {
                        console.error('Error al cargar el carrito desde localStorage:', error)
                        // Si hay error, reiniciar el carrito
                        this.resetCart()
                    }
                }
            }
        },

        async createOrder(orderData: CheckoutData) {
            try {
                this.loading = true
                const organizationSlug = useRuntimeConfig().public.organizationSlug

                // Preparar los items del pedido con la estructura correcta
                const items = orderData.items.map(item => ({
                    _id: this.generateId(),
                    type: 'product',
                    quantity: item.quantity,
                    totalPrice: item.totalPrice,
                    completed: false,
                    name: item.product.name,
                    media: item.product.media || [],
                    modifiers: item.selectedModifiers ? Object.entries(item.selectedModifiers).map(([key, value]) => ({
                        name: key,
                        value: value
                    })) : [],
                    offers: item.product.offers || []
                }))

                // Calcular fecha estimada de entrega (24-48h para envíos, 2h para recogida)
                const now = new Date()
                const estimatedReadyAt = new Date(now)
                if (orderData.shippingMethod === 'delivery') {
                    estimatedReadyAt.setHours(estimatedReadyAt.getHours() + 48)
                } else {
                    estimatedReadyAt.setHours(estimatedReadyAt.getHours() + 2)
                }

                // Establecer el estado de pago según el método
                const paymentStatus = orderData.paymentMethod === 'cash' ? 'pending' : 'pending'

                // Preparar los datos del pedido con la estructura completa
                const orderPayload = {
                    ...orderData,
                    items,
                    location: 'Tienda Online',
                    type: orderData.shippingMethod === 'delivery' ? 'delivery' : 'pickup',
                    source: 'web',
                    currency: 'EUR',
                    language: 'es',
                    orderAt: new Date(),
                    estimatedReadyAt,
                    client: {
                        firstName: orderData.firstName,
                        lastName: orderData.lastName,
                        email: orderData.email,
                        phone: {
                            number: orderData.phone,
                            countryCode: orderData.phonePrefix
                        }
                    },
                    deliveryAddress: orderData.shippingMethod === 'delivery' ? {
                        street: orderData.address,
                        city: orderData.city,
                        zipCode: orderData.postalCode,
                        country: 'ES'
                    } : null,
                    stateTimestamps: {
                        pending: new Date(),
                        preparing: null,
                        ready: null,
                        completed: null,
                        cancelled: null,
                        refunded: null
                    },
                    payment: {
                        method: orderData.paymentMethod,
                        status: paymentStatus,
                        amount: orderData.total,
                        transactionId: null
                    },
                    totals: {
                        subtotal: orderData.subtotal,
                        tax: Math.round(orderData.subtotal * 0.21), // 21% IVA
                        discount: 0,
                        deliveryFee: orderData.shipping,
                        tip: 0,
                        additionalCharges: 0,
                        total: orderData.total
                    }
                }

                // Crear el pedido en cloud.unfiniti.solutions
                const response = await $fetch<Order>(`https://cloud.unfiniti.solutions/api/${organizationSlug}/ecommerce/orders`, {
                    method: 'POST',
                    body: orderPayload
                })

                // Si el pedido se creó correctamente, enviar el correo de confirmación
                if (response && orderData.email) {
                    try {
                        await $fetch(`/api/ecommerce/send-confirmation`, {
                            method: 'POST',
                            body: {
                                order: response,
                                email: orderData.email
                            }
                        })
                    } catch (emailError) {
                        console.error('Error al enviar el correo de confirmación:', emailError)
                        // No fallamos el pedido si el correo falla
                    }
                }

                // Enviar evento de pedido completado
                if (import.meta.client) {
                    const event = new CustomEvent('order:created', { detail: response })
                    window.dispatchEvent(event)
                }

                return response
            } catch (error) {
                console.error('Error al crear el pedido:', error)
                throw error
            } finally {
                this.loading = false
            }
        },

        async clearCart() {
            this.cart.items = []
            this.cart.total = 0
            this.saveCartToLocalStorage()
        },

        async initCart() {
            await this.loadCartFromLocalStorage()
        },

        async getFeaturedProducts(limit: number = 8) {
            try {
                const organizationSlug = this.getOrganizationSlug()
                if (!organizationSlug) {
                    console.warn('No se pudo obtener el slug de la organización, saltando getFeaturedProducts')
                    return []
                }

                const params = new URLSearchParams({
                    pageSize: limit.toString(),
                    pageIndex: '0',
                    sortField: 'createdAt',
                    sortOrder: 'desc'
                })

                const response = await $fetch<TableData<Product>>(
                    `${API_BASE_URL}/${organizationSlug}/ecommerce/catalog/products?${params.toString()}`
                )

                return response.data
            } catch (error) {
                console.error('Error al obtener productos destacados:', error)
                toast.error('Error', {
                    description: 'No se pudieron cargar los productos destacados'
                })
                return []
            }
        },
    }
}) 