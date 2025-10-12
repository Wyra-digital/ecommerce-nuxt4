import { useQRStore } from '~/stores/qr'
import { useAuthStore } from '~/stores/auth'
import type { QRTransferResult } from '~/types/qr'

export const useQRTransfer = () => {
  const qrStore = useQRStore()
  const authStore = useAuthStore()

  // Transferir QR a usuario autenticado
  const transferQR = async (qrCode: string): Promise<QRTransferResult> => {
    try {
      const response = await qrStore.transferQR({ qrCode })
      
      if (response.success) {
        // Mostrar notificación de éxito
        console.log('QR transferido exitosamente')
        return { success: true, data: response.qr }
      } else {
        throw new Error('Error en la transferencia')
      }
    } catch (error: any) {
      console.error('Error transfiriendo QR:', error)
      return { 
        success: false, 
        error: error.message || 'Error transfiriendo QR' 
      }
    }
  }

  // Verificar si el usuario está autenticado usando el store
  const isAuthenticated = computed(() => authStore.isAuthenticated)

  // Redirigir a login si no está autenticado
  const requireAuth = () => {
    if (!authStore.isAuthenticated) {
      navigateTo('/auth/login')
      return false
    }
    return true
  }

  return {
    transferQR,
    isAuthenticated,
    requireAuth
  }
}