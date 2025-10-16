import type { Base, MultiLangString } from '@/types/common'
import type { MediaItem } from '@/types/media'
import type { Address, CommunicationPreferences, BillingInfo } from './client'

// Tipo de de relacion con la empresa
export type CompanyRelation = 'client' | 'supplier' | 'partner' | 'subcontractor' | 'other'

// Tamaño de empresa
export type CompanySize = 
    | 'micro'      // 1-10 empleados
    | 'small'      // 11-50 empleados
    | 'medium'     // 51-200 empleados
    | 'large'      // 201-1000 empleados
    | 'enterprise' // 1000+ empleados

// Estado de la empresa
export type CompanyStatus = 
    | 'potential'          // Empresa potencial
    | 'active'        // Cliente activo
    | 'inactive'      // Temporalmente inactivo
    | 'lost'          // Relación terminada

// Sector de la empresa
export type CompanySector = 
    // Comercio y Retail
    | 'retail'                    // Comercio minorista
    | 'wholesale'                 // Comercio mayorista
    | 'ecommerce'                 // Comercio electrónico
    
    // Alimentación y Hostelería
    | 'food_production'           // Producción de alimentos
    | 'food_service'              // Servicios de alimentación
    | 'restaurants'               // Restaurantes
    | 'hospitality'               // Hostelería
    | 'catering'                  // Catering
    
    // Tecnología y Comunicaciones
    | 'technology_software'       // Software y servicios TI
    | 'technology_hardware'       // Hardware y equipos
    | 'telecommunications'        // Telecomunicaciones
    | 'internet_services'         // Servicios de Internet
    | 'digital_media'             // Medios digitales
    
    // Servicios Financieros
    | 'banking'                   // Banca
    | 'insurance'                 // Seguros
    | 'investment'                // Inversiones
    | 'fintech'                   // Tecnología financiera
    | 'real_estate'              // Bienes raíces
    
    // Salud y Bienestar
    | 'healthcare_services'       // Servicios sanitarios
    | 'healthcare_products'       // Productos sanitarios
    | 'pharmaceutical'           // Farmacéutico
    | 'biotechnology'            // Biotecnología
    | 'wellness'                 // Bienestar y salud
    
    // Manufactura e Industria
    | 'manufacturing'            // Manufactura general
    | 'automotive'               // Automoción
    | 'aerospace'                // Aeroespacial
    | 'electronics'              // Electrónica
    | 'textiles'                 // Textil
    | 'furniture'                // Mobiliario
    
    // Construcción y Vivienda
    | 'construction'             // Construcción
    | 'architecture'             // Arquitectura
    | 'home_improvement'         // Mejora del hogar
    | 'building_materials'       // Materiales de construcción
    
    // Energía y Recursos
    | 'energy_traditional'       // Energía tradicional
    | 'energy_renewable'         // Energía renovable
    | 'utilities'                // Servicios públicos
    | 'mining'                   // Minería
    | 'oil_gas'                  // Petróleo y gas
    
    // Transporte y Logística
    | 'transportation'           // Transporte
    | 'logistics'                // Logística
    | 'shipping'                 // Envíos
    | 'warehousing'             // Almacenamiento
    
    // Servicios Profesionales
    | 'consulting'               // Consultoría
    | 'legal_services'           // Servicios legales
    | 'accounting'               // Contabilidad
    | 'marketing_advertising'    // Marketing y publicidad
    | 'human_resources'          // Recursos humanos
    
    // Educación y Formación
    | 'education_k12'            // Educación primaria/secundaria
    | 'education_higher'         // Educación superior
    | 'education_professional'   // Formación profesional
    | 'education_online'         // Educación en línea
    
    // Entretenimiento y Ocio
    | 'entertainment'            // Entretenimiento
    | 'media_production'         // Producción de medios
    | 'sports'                   // Deportes
    | 'gaming'                   // Juegos
    | 'tourism'                  // Turismo
    
    // Agricultura y Medio Ambiente
    | 'agriculture'              // Agricultura
    | 'forestry'                 // Silvicultura
    | 'environmental'            // Servicios medioambientales
    | 'waste_management'         // Gestión de residuos
    
    // Organizaciones
    | 'non_profit'               // Sin ánimo de lucro
    | 'government'               // Gobierno
    | 'associations'             // Asociaciones
    
    // Otros
    | 'other'                    // Otros sectores

export interface CompanyContact extends Client {
    id: string            // ID del cliente
    role: string         // Rol en la empresa
    isPrimary: boolean   // Contacto principal
    department?: string  // Departamento
}

// Interfaz principal de empresa
export interface Company extends Base {
    // Información básica
    status: CompanyStatus
    size: CompanySize
    sector: CompanySector
    relation: CompanyRelation
    
    // Datos de la empresa
    name: string
    logo?: MediaItem
    
    // Contacto y comunicación
    email: string
    phone: {
        prefix: string
        number: string
    }
    website?: string
    socialMedia?: {
        [key: string]: string
    }
    preferences: CommunicationPreferences
    
    // Ubicaciones
    addresses: Address[]
    
    // Información fiscal y pagos
    billingInfo: BillingInfo
        
    // Clasificación
    tags: string[]
    customFields?: Record<string, any>

    // Contactos
    contacts: CompanyContact[]
        
    // Metadatos
    metadata?: Record<string, any>
}
