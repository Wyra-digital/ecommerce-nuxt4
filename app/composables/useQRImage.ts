import QRCode from 'qrcode'

export const useQRImage = () => {
  // Generar imagen QR como data URL
  const generateQRImage = async (url: string, options?: {
    width?: number
    margin?: number
    color?: {
      dark: string
      light: string
    }
  }): Promise<string> => {
    try {
      // Verificar que estamos en el cliente y que el DOM está disponible
      if (typeof window === 'undefined' || typeof document === 'undefined') {
        throw new Error('QR generation only available on client side')
      }

      // Validar que la URL no esté vacía
      if (!url || url.trim() === '') {
        throw new Error('URL parameter is required and cannot be empty')
      }

      const defaultOptions = {
        width: 200,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        ...options
      }

      // Crear un canvas temporal para generar el QR
      const canvas = document.createElement('canvas')
      
      // Usar toDataURL con el canvas creado
      return await QRCode.toDataURL(canvas, url, {
        ...defaultOptions,
        errorCorrectionLevel: 'M'
      })
    } catch (error) {
      console.error('Error generando QR:', error)
      throw new Error('Error generando código QR')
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
      // Verificar que estamos en el cliente
      if (!import.meta.client) {
        throw new Error('QR generation only available on client side')
      }

      const defaultOptions = {
        width: 200,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        },
        ...options
      }

      return await QRCode.toString(url, { ...defaultOptions, type: 'svg' })
    } catch (error) {
      console.error('Error generando QR SVG:', error)
      throw new Error('Error generando código QR SVG')
    }
  }

  return {
    generateQRImage,
    generateQRSVG
  }
}
