import { defineStore } from 'pinia'
import type { 
  QRData, 
  CreateQRRequest, 
  CreateQRResponse, 
  TransferQRRequest, 
  TransferQRResponse 
} from '~/types/qr'

export const useQRStore = defineStore('qr', () => {
  // Estado
  const currentQR = ref<QRData | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Acciones
  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const setError = (errorMessage: string | null) => {
    error.value = errorMessage
  }

  const setCurrentQR = (qr: QRData | null) => {
    currentQR.value = qr
  }

  const clearError = () => {
    error.value = null
  }

  // Crear QR anónimo
  const createAnonymousQR = async (data: CreateQRRequest): Promise<CreateQRResponse> => {
    try {
      setLoading(true)
      clearError()

      const response = await $fetch<{
        success: boolean
        data: {
          isNew: boolean
          qr: QRData
          upsell: {
            message: string
            benefits: string[]
          }
        }
        message: string
      }>('/api/qr/create-anonymous', {
        method: 'POST',
        body: data
      })

      if (response.success && response.data?.qr) {
        const result: CreateQRResponse = {
          success: true,
          isNew: response.data.isNew,
          qr: response.data.qr,
          upsell: response.data.upsell
        }
        setCurrentQR(result.qr)
        return result
      } else {
        throw new Error('Error en la respuesta del servidor')
      }
    } catch (err: unknown) {
      const errorMessage = (err as { data?: { message?: string }; message?: string }).data?.message || 
                          (err as { message?: string }).message || 'Error creando QR'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Crear QR para usuario autenticado
  const createUserQR = async (data: CreateQRRequest): Promise<CreateQRResponse> => {
    try {
      setLoading(true)
      clearError()

      const { getAuthHeaders } = useAuthToken()

      const response = await $fetch<{
        success: boolean
        data: {
          qr: QRData
        }
        message: string
      }>('/api/qr/create', {
        method: 'POST',
        body: data,
        headers: getAuthHeaders()
      })

      if (response.success && response.data?.qr) {
        const result: CreateQRResponse = {
          success: true,
          isNew: true, // Siempre es nuevo para usuarios autenticados
          qr: response.data.qr,
          upsell: {
            message: 'QR creado exitosamente',
            benefits: []
          }
        }
        setCurrentQR(result.qr)
        return result
      } else {
        throw new Error('Error en la respuesta del servidor')
      }
    } catch (err: unknown) {
      const errorMessage = (err as { data?: { message?: string }; message?: string }).data?.message || 
                          (err as { message?: string }).message || 'Error creando QR'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Transferir QR a usuario autenticado
  const transferQR = async (data: TransferQRRequest): Promise<TransferQRResponse> => {
    try {
      setLoading(true)
      clearError()

      const { getAuthHeaders } = useAuthToken()

      const response = await $fetch<{
        success: boolean
        data: {
          qr: QRData
        }
        message: string
      }>('/api/qr/transfer', {
        method: 'POST',
        body: data,
        headers: getAuthHeaders()
      })

      if (response.success && response.data?.qr) {
        const result: TransferQRResponse = {
          success: true,
          message: response.message,
          qr: response.data.qr
        }
        setCurrentQR(result.qr)
        return result
      } else {
        throw new Error('Error en la respuesta del servidor')
      }
    } catch (err: unknown) {
      const errorMessage = (err as { data?: { message?: string }; message?: string }).data?.message || 
                          (err as { message?: string }).message || 'Error transfiriendo QR'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Removido: ahora usamos el composable useAuthToken

  // Generar imagen QR usando la librería QRCode
  const generateQRImage = async (url: string, options?: {
    width?: number
    margin?: number
    color?: {
      dark: string
      light: string
    }
  }): Promise<string> => {
    try {
      const QRCode = await import('qrcode')
      
      const defaultOptions = {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        ...options
      }

      return await QRCode.toDataURL(url, defaultOptions)
    } catch (err: unknown) {
      throw new Error('Error generando imagen QR: ' + (err as Error).message)
    }
  }

  // Generar QR en formato SVG
  const generateQRSVG = async (url: string, options?: {
    width?: number
    margin?: number
    color?: {
      dark: string
      light: string
    }
  }): Promise<string> => {
    try {
      const QRCode = await import('qrcode')
      
      const defaultOptions = {
        width: 300,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        ...options
      }

      return await QRCode.toString(url, { ...defaultOptions, type: 'svg' })
    } catch (err: unknown) {
      throw new Error('Error generando SVG QR: ' + (err as Error).message)
    }
  }

  // Descargar QR como PNG
  const downloadQRPNG = async (qrDataUrl: string, filename?: string) => {
    try {
      const link = document.createElement('a')
      link.download = filename || `qr-code-${Date.now()}.png`
      link.href = qrDataUrl
      link.click()
    } catch (err: unknown) {
      throw new Error('Error descargando PNG QR: ' + (err as Error).message)
    }
  }

  // Descargar QR como SVG
  const downloadQRSVG = async (url: string, filename?: string) => {
    try {
      const svgString = await generateQRSVG(url)
      const blob = new Blob([svgString], { type: 'image/svg+xml' })
      const urlObj = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = filename || `qr-code-${Date.now()}.svg`
      link.href = urlObj
      link.click()
      URL.revokeObjectURL(urlObj)
    } catch (err: unknown) {
      throw new Error('Error descargando SVG QR: ' + (err as Error).message)
    }
  }

  // Copiar al portapapeles
  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (err: unknown) {
      console.error('Error copiando al portapapeles:', err)
      return false
    }
  }

  // Compartir QR usando Web Share API
  const shareQR = async (data: {
    title?: string
    text?: string
    url: string
  }): Promise<boolean> => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: data.title || 'Código QR',
          text: data.text || 'Comparte este código QR',
          url: data.url
        })
        return true
      } else {
        // Fallback: copiar al portapapeles
        return await copyToClipboard(data.url)
      }
    } catch (err: unknown) {
      console.error('Error compartiendo QR:', err)
      return false
    }
  }

  // Validar URL
  const validateURL = (url: string): boolean => {
    try {
      new URL(url)
      return true
    } catch {
      return false
    }
  }

  // Limpiar estado
  const reset = () => {
    currentQR.value = null
    isLoading.value = false
    error.value = null
  }

  return {
    // Estado
    currentQR,
    isLoading,
    error,

    // Acciones
    createAnonymousQR,
    createUserQR,
    transferQR,
    generateQRImage,
    generateQRSVG,
    downloadQRPNG,
    downloadQRSVG,
    copyToClipboard,
    shareQR,
    validateURL,
    setCurrentQR,
    setLoading,
    setError,
    clearError,
    reset
  }
})