import type { ObjectId } from "mongodb"
import type { MediaItem } from '@/types/media'
import type { Base, MultiLangString } from '@/types/common'

export type { MultiLangString }

// Disponibilidad por ubicación
export interface LocationAvailability {
    location: string
    active: boolean
    price: number
    availability: {
        isAlwaysAvailable: boolean
        monday: any[]
        tuesday: any[]
        wednesday: any[]
        thursday: any[]
        friday: any[]
        saturday: any[]
        sunday: any[]
    }
}

// Modificador
export interface Modifier {
    _id: string
    name: MultiLangString
    description: MultiLangString
    type: 'single' | 'multiple' | 'quantity' | 'text' | 'color' | 'printing' | 'archive'
    generateVariants: boolean
    mediaReference?: number

    // Para tipos select/multiselect
    options?: ModifierOption[]

    // Validación
    validation?: {
        min?: number
        max?: number
        pattern?: string
        formats?: string[]
    }

    // Submodificadores se activan cuando se selecciona una opción
    subModifiers?: {
        activeOptions: string[]
        subModifiers: Modifier[]
    }[]
    
    // Grupos de submodificadores (para impresión)
    subModifiersGroups?: {
        name: MultiLangString
        subModifiers: Modifier[]
        generateVariants?: boolean
    }[]
}

// Interfaz explícita para ModifierOption
export interface ModifierOption {
    _id: string  // Ahora es obligatorio
    media?: MediaItem | MediaItem[]
    value: string | string[]
    label: MultiLangString
    priceIncrement?: number
    active: boolean
    imageReference?: number
    syncState: boolean
    
    // Para opciones de tipo quantity
    defaultQuantity?: number
    minQuantity?: number
    maxQuantity?: number
}

// Variante de producto
export interface ProductVariant {
    variantId: string
    name: string

    // Configuración de variante
    attributes: Record<string, string>  // ej: { color: 'rojo', talla: 'XL' }
    sku: string
    gtin?: string

    // Inventario
    stock: number
}

export interface Offer {
    name: string
    startDate: Date
    endDate: Date
    active: boolean
    percentage: number
}

/* ------------------------------------------------------------ */

// Producto
export interface Product extends Base {
    _id?: string | ObjectId
    name: MultiLangString
    slug: MultiLangString
    shortDescription: MultiLangString
    description: MultiLangString

    media: MediaItem[]
    featured: boolean

    badges: Array<{
        text: MultiLangString
        color: string
    }>
    category_level_1?: string
    category_level_2?: string
    category_level_3?: string
    cost: number

    metadata: Record<string, any>

    // Disponibilidad
    locations: LocationAvailability[]

    // Details
    weight: number
    dimensions: {
        length: number
        width: number
        height: number
        unit: 'cm' | 'in'
    }
    tags?: string[]
    specifications?: Record<string, string>

    // Referencias
    sku: string
    mpn: string
    gtin: string
    brand: string
    supplier: string
    supplierUrl: string

    // Modificadores y variantes
    modifiers: Modifier[]
    variants: ProductVariant[]

    // Ofertas
    offers: Offer[]

    // Estado y auditoría
    active: boolean
    createdBy?: string
    updatedBy?: string
}

export interface Category extends Base {
    name: MultiLangString
    slug: MultiLangString
    active: boolean
    shortDescription?: MultiLangString
    description?: MultiLangString
    media: MediaItem[]
    parent?: string
    children?: Category[]
    level: number
    order: number
    metadata: Record<string, any>
    productsCount?: number
    createdBy?: string
    updatedBy?: string
}

// Pack de productos
export interface Pack extends Base {
    name: MultiLangString
    slug: MultiLangString
    shortDescription: MultiLangString
    description: MultiLangString
    media: MediaItem[]
    featured: boolean
    badges: Array<{
        text: MultiLangString
        color: string
    }>
    category_level_1?: string
    category_level_2?: string
    category_level_3?: string
    cost: number
    metadata: Record<string, any>
    locations: LocationAvailability[]
    groups: Array<{
        name: MultiLangString
        description: MultiLangString
        products: Array<{
            product: string | ObjectId
            quantity: number
            discount: number
        }>
    }>
    active: boolean
    createdBy?: string
    updatedBy?: string
}

// Servicio
export interface Service extends Base {
    name: MultiLangString
    slug: MultiLangString
    shortDescription: MultiLangString
    description: MultiLangString
    media: MediaItem[]
    featured: boolean
    badges: Array<{
        text: MultiLangString
        color: string
    }>
    category: string | ObjectId
    cost: number
    metadata: Record<string, any>
    locations: LocationAvailability[]
    active: boolean
    createdBy?: string
    updatedBy?: string
}

// Grupo de modificadores
export interface ModifierGroup extends Base {
    name: string
    modifiers: Modifier[]
}