import 'vanilla-cookieconsent/dist/cookieconsent.css'
import * as CookieConsent from 'vanilla-cookieconsent'
import { useGtag } from '#imports'

// Constantes para categorías
const CAT_NECESSARY = "necessary"
const CAT_ANALYTICS = "analytics"
const CAT_ADVERTISEMENT = "advertisement"
const CAT_FUNCTIONALITY = "functionality"
const CAT_SECURITY = "security"

// Constantes para servicios
const SERVICE_AD_STORAGE = 'ad_storage'
const SERVICE_AD_USER_DATA = 'ad_user_data'
const SERVICE_AD_PERSONALIZATION = 'ad_personalization'
const SERVICE_ANALYTICS_STORAGE = 'analytics_storage'
const SERVICE_FUNCTIONALITY_STORAGE = 'functionality_storage'
const SERVICE_PERSONALIZATION_STORAGE = 'personalization_storage'
const SERVICE_SECURITY_STORAGE = 'security_storage'

export default defineNuxtPlugin(() => {
  if (import.meta.server) return

  // No mostrar consentimiento de cookies en páginas de redirección
  const route = useRoute()
  if (route.params.code) {
    return
  }

  const { gtag, initialize } = useGtag()
  let gtagInitialized = false

  // Función para actualizar el consentimiento de gtag
  function updateGtagConsent() {
    const consentUpdate: Record<string, 'granted' | 'denied'> = {
      [SERVICE_ANALYTICS_STORAGE]: CookieConsent.acceptedService(SERVICE_ANALYTICS_STORAGE, CAT_ANALYTICS) ? 'granted' : 'denied',
      [SERVICE_AD_STORAGE]: CookieConsent.acceptedService(SERVICE_AD_STORAGE, CAT_ADVERTISEMENT) ? 'granted' : 'denied',
      [SERVICE_AD_USER_DATA]: CookieConsent.acceptedService(SERVICE_AD_USER_DATA, CAT_ADVERTISEMENT) ? 'granted' : 'denied',
      [SERVICE_AD_PERSONALIZATION]: CookieConsent.acceptedService(SERVICE_AD_PERSONALIZATION, CAT_ADVERTISEMENT) ? 'granted' : 'denied',
      [SERVICE_FUNCTIONALITY_STORAGE]: CookieConsent.acceptedService(SERVICE_FUNCTIONALITY_STORAGE, CAT_FUNCTIONALITY) ? 'granted' : 'denied',
      [SERVICE_PERSONALIZATION_STORAGE]: CookieConsent.acceptedService(SERVICE_PERSONALIZATION_STORAGE, CAT_FUNCTIONALITY) ? 'granted' : 'denied',
      [SERVICE_SECURITY_STORAGE]: CookieConsent.acceptedService(SERVICE_SECURITY_STORAGE, CAT_SECURITY) ? 'granted' : 'denied'
    }

    gtag('consent', 'update', consentUpdate)

    // Inicializar Google Analytics si es necesario
    if (CookieConsent.acceptedService(SERVICE_ANALYTICS_STORAGE, CAT_ANALYTICS) && !gtagInitialized) {
      initialize()
      gtagInitialized = true
      console.log('Analytics initialized')
    }
  }

  CookieConsent.run({
    categories: {
      [CAT_NECESSARY]: {
        enabled: true,
        readOnly: true
      },
      [CAT_ANALYTICS]: {
        enabled: false,
        autoClear: {
          cookies: [
            {
              name: /^_ga/,
              domain: '.example.com'
            },
            {
              name: '_gid',
              domain: '.example.com'
            },
            {
              name: '_gat',
              domain: '.example.com'
            },
            {
              name: '_gcl_au',
              domain: '.example.com'
            }
          ]
        },
        services: {
          [SERVICE_ANALYTICS_STORAGE]: {
            label: 'Analytics Storage'
          }
        }
      },
      [CAT_ADVERTISEMENT]: {
        enabled: false,
        services: {
          [SERVICE_AD_STORAGE]: {
            label: 'Ad Storage'
          },
          [SERVICE_AD_USER_DATA]: {
            label: 'Ad User Data'
          },
          [SERVICE_AD_PERSONALIZATION]: {
            label: 'Ad Personalization'
          }
        }
      },
      [CAT_FUNCTIONALITY]: {
        enabled: false,
        services: {
          [SERVICE_FUNCTIONALITY_STORAGE]: {
            label: 'Functionality Storage'
          },
          [SERVICE_PERSONALIZATION_STORAGE]: {
            label: 'Personalization Storage'
          }
        }
      },
      [CAT_SECURITY]: {
        enabled: false,
        services: {
          [SERVICE_SECURITY_STORAGE]: {
            label: 'Security Storage'
          }
        }
      }
    },
    language: {
      default: 'es',
      translations: {
        es: {
          consentModal: {
            title: 'Cookie Consent',
            description: 'We use cookies to enhance your experience and analyze our traffic.',
            acceptAllBtn: 'Accept All',
            acceptNecessaryBtn: 'Reject All',
            showPreferencesBtn: 'Manage Preferences'
          },
          preferencesModal: {
            title: 'Cookie Preferences',
            acceptAllBtn: 'Accept All',
            acceptNecessaryBtn: 'Reject All',
            savePreferencesBtn: 'Save Preferences',
            closeIconLabel: 'Close',
            sections: [
              {
                title: 'Usage',
                description: 'We use cookies to enhance your experience and analyze our traffic.'
              },
              {
                title: 'Necessary',
                description: 'These cookies are essential for the website to function properly.',
                linkedCategory: CAT_NECESSARY
              },
              {
                title: 'Analytics',
                description: 'These cookies help us understand how visitors interact with our website.',
                linkedCategory: CAT_ANALYTICS,
                cookieTable: {
                  headers: {
                    name: 'Cookie',
                    domain: 'Service',
                    description: 'Description',
                    expiration: 'Expiration'
                  },
                  body: [
                    {
                      name: '_ga',
                      domain: 'Google Analytics',
                      description: 'Google Analytics tracking',
                      expiration: '2 years'
                    },
                    {
                      name: '_gid',
                      domain: 'Google Analytics',
                      description: 'Google Analytics ID',
                      expiration: '24 hours'
                    },
                    {
                      name: '_gat',
                      domain: 'Google Analytics',
                      description: 'Google Analytics throttling',
                      expiration: '1 minute'
                    },
                    {
                      name: '_gcl_au',
                      domain: 'Google Analytics',
                      description: 'Google AdSense conversion',
                      expiration: '90 days'
                    }
                  ]
                }
              },
              {
                title: 'Advertisement',
                description: 'These cookies are used to show relevant ads.',
                linkedCategory: CAT_ADVERTISEMENT
              },
              {
                title: 'Functionality',
                description: 'These cookies remember your preferences.',
                linkedCategory: CAT_FUNCTIONALITY
              },
              {
                title: 'Security',
                description: 'These cookies help keep our website secure.',
                linkedCategory: CAT_SECURITY
              },
              {
                title: 'More Information',
                description: 'For more information, please visit our Cookie Policy.'
              }
            ]
          }
        }
      }
    },
    guiOptions: {
      consentModal: {
        layout: 'box',
        position: 'bottom left',
        equalWeightButtons: true,
        flipButtons: false
      },
      preferencesModal: {
        layout: 'box',
        equalWeightButtons: true,
        flipButtons: false
      }
    },
    onFirstConsent: updateGtagConsent,
    onConsent: updateGtagConsent,
    onChange: updateGtagConsent
  })
}) 