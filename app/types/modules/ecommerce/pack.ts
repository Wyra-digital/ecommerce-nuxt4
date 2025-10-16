import type { LocationAvailability, Product } from './catalog'
import type { MediaItem } from '@/types/media'
import type { Base, MultiLangString } from '@/types/common'

// Interfaz para grupos dentro del pack
export interface PackGroup {
    _id?: string
    name: MultiLangString
    description?: MultiLangString
    minSelections: number
    maxSelections: number
    products: {
        product: Product // ID del producto o el producto completo
        price: number
        active: boolean
    }[]
}

// Interfaz principal para packs
export interface Pack extends Base {
   // Información básica
   name: MultiLangString
   slug: MultiLangString
   description: MultiLangString
   shortDescription?: MultiLangString
   badges: {
       text: Record<string, string>
       color: string
   }[]
   featured?: boolean

   // Multimedia
   media: MediaItem[]

   // Detalles
   tags?: string[]

   // Actualizar la sección de disponibilidad
   locations: LocationAvailability[]

   // Grupos de productos que componen el pack
   groups: PackGroup[]

   // Referencias
   qrCode?: string
   
   // Metadatos adicionales
   metadata?: Record<string, any>
}
