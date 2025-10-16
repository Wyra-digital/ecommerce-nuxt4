import type { Base, MultiLangString } from '@/types/common'
import type { MediaItem } from '@/types/media'

// Estados del funnel de ventas (simplificado pero versátil)
export type ClientStatus = 
    | 'potential'        // Cliente/Empresa potencial
    | 'active'          // Cliente/Empresa activo
    | 'inactive'        // Cliente/Empresa inactivo
    | 'lost'            // Cliente/Empresa perdido

// Origen del contacto (más genérico)
export type LeadSource =
    | 'referral'         // Recomendación
    | 'website'          // Sitio web
    | 'social_media'     // Redes sociales
    | 'walk_in'          // Visita presencial
    | 'advertising'      // Publicidad
    | 'marketplace'      // Plataformas online
    | 'other'            // Otros


// Dirección
export interface Address {
    address: string
    city: string
    country: string
    state: string
    zipCode: string
    isDefault: boolean
}

// Preferencias de comunicación
export interface CommunicationPreferences {
    language: string
    timezone: string
    notifications: {
        email: boolean
        phone: boolean
        sms: boolean
        whatsapp: boolean
        push: boolean
    }
}

// Información fiscal y pagos
export interface BillingInfo {
    name: string
    email: string
    phone: {
        prefix: string
        number: string
    }
    address: Address
    vatNumber?: string
}

// Tipo para las notas
export interface ClientNote {
    id: string
    content: string        // Contenido en HTML del RichTextEditor
    tags: string[]
    pinned?: boolean      // Para fijar notas importantes
    metadata?: {
        createdAt: Date
        editedAt?: Date
        createdBy?: {
            id: string
            name: string
            avatar?: string
        }
        editedBy?: {
            id: string
            name: string
            avatar?: string
        }
    }
}

// Interfaz principal del cliente
export interface Client extends Base {
    firebaseUid?: string
    loginProvider?: string
    pushId?: string
    
    // Datos personales
    firstName: string
    lastName: string
    email: string
    birthDate?: Date
    gender?: 'male' | 'female' | 'other'
    phone?: {
        prefix: string
        number: string
    }
    avatar?: MediaItem

    // Información básica
    status: ClientStatus
    source: LeadSource
    otherSource?: string
    preferredContactMethod?: string
    score?: number
    tags: string[] // Etiquetas personalizadas

    // Puntos
    points?: number
    achievements?: string[]   
    pointsHistory?: {
        date: Date
        points: number
        description: string
    }[],

    socialMedia?: {
        [key: string]: string  // Cualquier red social
    }

    customFields?: Record<string, any> // Campos personalizados
    company: string[] // Empresas asociadas
    preferences: CommunicationPreferences

    // Documentación
    notes: ClientNote[]

    // Ubicaciones
    addresses: Address[]

    registered: boolean;
    registeredAt: Date;
    
    // Información fiscal y pagos
    billingInfo: BillingInfo
   
    // Metadatos
    metadata?: Record<string, any> // Metadatos adicionales
    lastLogin: Date // Último acceso
    lastPaymentMethod?: string
    verify: boolean
    terms: boolean
    privacy: boolean
}
