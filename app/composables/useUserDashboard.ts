import { useQRStore } from '~/stores/qr'
import { useAuthStore } from '~/stores/auth'
import type { QRData } from '~/types/qr'

export const useUserDashboard = () => {
  const qrStore = useQRStore()
  const authStore = useAuthStore()

  // Estado del dashboard
  const qrList = ref<QRData[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // Cargar QRs del usuario
  const loadUserQRs = async () => {
    try {
      isLoading.value = true
      error.value = null
      
      // Verificar que el usuario esté autenticado
      if (!authStore.user?.id) {
        console.log('Usuario no autenticado, no se cargan QRs')
        qrList.value = []
        return
      }
      
      // Llamada real a la API
      const response = await $fetch<{
        success: boolean
        data: {
          qrs: QRData[]
          pagination: any
          statistics: any
        }
        message: string
      }>('/api/qr/list', {
        headers: {
          'Authorization': `Bearer ${authStore.token}`
        }
      })
      
      if (response.success && response.data?.qrs) {
        qrList.value = response.data.qrs
        console.log('QRs cargados:', response.data.qrs.length)
      } else {
        qrList.value = []
        console.log('No se encontraron QRs para el usuario')
      }
      
    } catch (err: any) {
      console.error('Error cargando QRs:', err)
      // Si hay error, mostrar lista vacía en lugar de datos de ejemplo
      qrList.value = []
      error.value = err.message || 'Error cargando códigos QR'
    } finally {
      isLoading.value = false
    }
  }

  // Crear nuevo QR
  const createNewQR = async (data: {
    originalUrl: string
    title?: string
    description?: string
  }) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await $fetch<{
        success: boolean
        data: QRData
        message: string
      }>('/api/qr/create-anonymous', {
        method: 'POST',
        body: data,
        headers: {
          'Authorization': `Bearer ${authStore.token}`
        }
      })
      
      if (response.success && response.data) {
        qrList.value.unshift(response.data)
        return { success: true, qr: response.data }
      } else {
        throw new Error(response.message || 'Error creando código QR')
      }
      
    } catch (err: any) {
      error.value = err.message || 'Error creando código QR'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  // Actualizar QR
  const updateQR = async (qrCode: string, data: {
    title?: string
    description?: string
    originalUrl?: string
    isActive?: boolean
    expirationDate?: string
  }) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await $fetch<{
        success: boolean
        data: QRData
        message: string
      }>(`/api/qr/${qrCode}`, {
        method: 'PUT',
        body: data,
        headers: {
          'Authorization': `Bearer ${authStore.token}`
        }
      })
      
      if (response.success && response.data) {
        const qrIndex = qrList.value.findIndex(qr => qr.code === qrCode)
        if (qrIndex !== -1) {
          qrList.value[qrIndex] = response.data
        }
        return { success: true }
      } else {
        throw new Error(response.message || 'Error actualizando código QR')
      }
      
    } catch (err: any) {
      error.value = err.message || 'Error actualizando código QR'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  // Eliminar QR
  const deleteQR = async (qrCode: string) => {
    try {
      isLoading.value = true
      error.value = null
      
      const response = await $fetch<{
        success: boolean
        message: string
      }>(`/api/qr/${qrCode}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${authStore.token}`
        }
      })
      
      if (response.success) {
        qrList.value = qrList.value.filter(qr => qr.code !== qrCode)
        return { success: true }
      } else {
        throw new Error(response.message || 'Error eliminando código QR')
      }
      
    } catch (err: any) {
      error.value = err.message || 'Error eliminando código QR'
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  // Obtener QR por código
  const getQRByCode = (qrCode: string) => {
    return qrList.value.find(qr => qr.code === qrCode)
  }

  // Estadísticas del dashboard
  const stats = computed(() => {
    const totalQRs = qrList.value.length
    const totalVisits = qrList.value.reduce((sum, qr) => sum + qr.visits, 0)
    const todayVisits = qrList.value.reduce((sum, qr) => {
      const today = new Date().toISOString().split('T')[0]
      const qrDate = new Date(qr.createdAt).toISOString().split('T')[0]
      return qrDate === today ? sum + qr.visits : sum
    }, 0)
    const activeQRs = qrList.value.length // Por ahora todos están activos

    return {
      totalQRs,
      totalVisits,
      todayVisits,
      activeQRs
    }
  })

  // Filtrar QRs
  const filterQRs = (query: string, sortBy: string) => {
    let filtered = [...qrList.value]

    // Filtrar por búsqueda
    if (query) {
      const searchQuery = query.toLowerCase()
      filtered = filtered.filter(qr => 
        qr.title?.toLowerCase().includes(searchQuery) ||
        qr.originalUrl.toLowerCase().includes(searchQuery) ||
        qr.description?.toLowerCase().includes(searchQuery)
      )
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'visits':
          return b.visits - a.visits
        case 'title':
          return (a.title || '').localeCompare(b.title || '')
        case 'createdAt':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    })

    return filtered
  }

  // Limpiar estado
  const clearError = () => {
    error.value = null
  }

  return {
    // Estado
    qrList: readonly(qrList),
    isLoading: readonly(isLoading),
    error: readonly(error),
    stats,

    // Acciones
    loadUserQRs,
    createNewQR,
    updateQR,
    deleteQR,
    getQRByCode,
    filterQRs,
    clearError
  }
}
