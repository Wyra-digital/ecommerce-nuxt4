// Importar constantes desde el plugin de cookies
const CAT_ANALYTICS = "analytics"
const SERVICE_ANALYTICS_STORAGE = 'analytics_storage'

interface AnalyticsParameters {
  event_category?: string
  event_label?: string
  value?: number
  [key: string]: unknown
}

export const useAnalytics = () => {
  const { gtag } = useGtag()

  // Verificar si el usuario ha dado consentimiento para analytics
  const hasAnalyticsConsent = (): boolean => {
    if (import.meta.server) return false
    
    try {
      // Acceder a CookieConsent de forma segura
      const CookieConsent = (window as unknown as Record<string, unknown>).CookieConsent
      if (!CookieConsent || typeof CookieConsent !== 'object') return false
      
      const consent = CookieConsent as { acceptedService?: (service: string, category: string) => boolean }
      return consent.acceptedService?.(SERVICE_ANALYTICS_STORAGE, CAT_ANALYTICS) || false
    } catch (error) {
      console.warn('Error checking analytics consent:', error)
      return false
    }
  }

  // Enviar evento de forma segura (solo si hay consentimiento)
  const trackEvent = (eventName: string, parameters?: AnalyticsParameters) => {
    if (import.meta.server) return
    
    if (!hasAnalyticsConsent()) {
      console.log(`Analytics event blocked (no consent): ${eventName}`)
      return
    }

    try {
      gtag('event', eventName, {
        event_category: parameters?.event_category || 'engagement',
        event_label: parameters?.event_label || '',
        value: parameters?.value || 1,
        ...parameters
      })
      console.log(`Analytics event sent: ${eventName}`, parameters)
    } catch (error) {
      console.error('Error sending analytics event:', error)
    }
  }

  // Enviar evento de conversión
  const trackConversion = (eventName: string, parameters?: AnalyticsParameters) => {
    trackEvent(eventName, {
      event_category: 'conversion',
      ...parameters
    })
  }

  // Enviar evento de engagement
  const trackEngagement = (eventName: string, parameters?: AnalyticsParameters) => {
    trackEvent(eventName, {
      event_category: 'engagement',
      ...parameters
    })
  }

  // Enviar evento de error
  const trackError = (eventName: string, parameters?: AnalyticsParameters) => {
    trackEvent(eventName, {
      event_category: 'error',
      ...parameters
    })
  }

  // Enviar evento de autenticación
  const trackAuth = (eventName: string, parameters?: AnalyticsParameters) => {
    trackEvent(eventName, {
      event_category: 'authentication',
      ...parameters
    })
  }

  return {
    hasAnalyticsConsent,
    trackEvent,
    trackConversion,
    trackEngagement,
    trackError,
    trackAuth
  }
}