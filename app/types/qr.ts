// Tipos para QR Codes
export interface QRData {
  code: string
  originalUrl: string
  title?: string
  description?: string
  shortUrl: string
  visits: number
  createdAt: string
  userId?: string
  isActive?: boolean
  expiresAt?: string
}

export interface CreateQRRequest {
  originalUrl: string
  title?: string
  description?: string
  isActive?: boolean
  expiresAt?: string
}

export interface CreateQRResponse {
  success: boolean
  isNew: boolean
  qr: QRData
  upsell: {
    message: string
    benefits: string[]
  }
}

export interface TransferQRRequest {
  qrCode: string
}

export interface TransferQRResponse {
  success: boolean
  message: string
  qr: QRData
}

// Tipos para la store
export interface QRStoreState {
  currentQR: QRData | null
  isLoading: boolean
  error: string | null
}

// Tipos para composables
export interface QRTransferResult {
  success: boolean
  data?: QRData
  error?: string
}

// Tipos para componentes
export interface UpsellCardProps {
  qrCode?: string
  showContinue?: boolean
  showTransfer?: boolean
}

export interface UpsellCardEmits {
  register: []
  continue: []
  transfer: [success: boolean]
}