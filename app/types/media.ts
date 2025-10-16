import type { ObjectId } from 'mongodb'
import type { Base } from './common'

// Tipos de archivo soportados
export type MediaType = 'image' | 'video'
export type ImageSize = 'thumb' | 'small' | 'medium' | 'large'

// Dimensiones de imagen
export interface ImageDimensions {
    width: number
    height: number
}

// Tamaños predefinidos para AVIF
export const IMAGE_SIZES = {
    thumb: { width: 100, height: 100 },
    small: { width: 300, height: 300 },
    medium: { width: 600, height: 600 },
    large: { width: 1200, height: 1200 }
} as const

// URLs para diferentes tamaños
export interface MediaUrls {
    thumb: string
    small: string
    medium: string
    large: string
}

// Item multimedia
export interface MediaItem extends Base {
    _id: ObjectId | string
    organizationId: string
    filename: string
    title: string
    alt: string
    type: MediaType
    mimeType: string
    size: number
    dimensions: ImageDimensions
    urls: MediaUrls
    source?: string // De dónde viene la imagen (ej: "product/123")
    metadata: Record<string, any>
    status?: 'uploading' | 'complete' | 'error'
    progress?: number
    preview?: string | null
    file?: File
}

// Estado del store
export interface MediaState {
    items: MediaItem[]
    filters: MediaFilters
    pagination: PaginationState
    processing: boolean
    uploadQueue: UploadQueueItem[]
    selectedItems: MediaItem[]
}

// Filtros
export interface MediaFilters {
    search?: string
    source?: string
}

// Paginación
export interface PaginationState {
    page: number
    perPage: number
    total: number
}

// Cola de subida
export interface UploadQueueItem {
    id: string
    file: File
    preview?: string
    progress: number
    status: 'pending' | 'uploading' | 'complete' | 'error'
    error?: string
} 