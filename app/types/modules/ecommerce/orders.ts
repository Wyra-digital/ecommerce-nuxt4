import type { Base } from '@/types/common'
import type { Address, Client } from '@/types/modules/crm/client'
import type { Product } from './catalog'
import type { Pack } from './pack'
import type { Coupon } from '@/types/modules/promotions/coupon'

// Estado del pedido
export type OrderStatus = 
    | 'pending'          // Pendiente de confirmar
    | 'preparing'        // En preparación
    | 'ready'            // Enviado / pendiente de recoger
    | 'completed'        // Completado y cobrado
    | 'cancelled'        // Cancelado
    | 'refunded'         // Reembolsado



// Método de pago
export type PaymentMethod = 
    | 'cash'            // Efectivo
    | 'card'            // Tarjeta
    | 'online'          // Pago online
    | 'marketplace'     // Pago a través del marketplace

// Estado del pago
export type PaymentStatus = 
    | 'pending'         // Pendiente
    | 'paid'            // Pagado
    | 'refunded'        // Reembolsado
    | 'failed'          // Fallido


// Item del pedido
export interface OrderItem {
    _id: string
    type: 'product' | 'pack'
    quantity: number
    totalPrice: number
    completed?: boolean
    name: any // objeto multiidioma
    media: any[] // imágenes del producto
    modifiers?: any[] // modificadores
    offers: any[] // ofertas aplicadas
}

// Información de pago
export interface PaymentInfo {
    method: PaymentMethod | null
    status: PaymentStatus | null
    amount: number
    transactionId?: string
}

// Notas del pedido
export interface OrderNote {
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

// Interfaz principal del pedido
export interface Order extends Base {
    // Información básica
    orderNumber: string
    status: OrderStatus
    source: 'web' | 'app' | 'pos' | 'phone' | 'amazon' | 'other'
    type: 'local' | 'pickup' | 'delivery'
    location: string
    
    // Cliente
    client?: Client
    
    // Items del pedido
    items: OrderItem[]
    
    // Tiempos
    orderAt: Date           // Hora del pedido
    estimatedReadyAt?: Date   // Tiempo estimado de finalización
    stateTimestamps: Record<OrderStatus, Date> // Tiempo en cada estado
    
    // Cálculos
    totals: {
        subtotal: number
        tax: number
        discount?: number
        deliveryFee?: number
        tip?: number
        additionalCharges?: number
        total: number
    }
    coupon?: Coupon

    // Información adicional
    currency: string
    language: string
    
    // Entrega
    deliveryAddress?: Address
    
    // Pago
    payment: PaymentInfo

    // Información adicional
    observations?: string           // Notas del cliente
    notes?: OrderNote[]   // Notas internas
    
    // Metadatos
    metadata?: Record<string, any>
}
