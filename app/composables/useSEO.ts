/**
 * Composable para manejar SEO dinámico en example.com
 * Proporciona funciones para configurar metadatos, Open Graph y Schema.org
 */

export const useSEO = () => {
  /**
   * Configura SEO básico para una página
   */
  const setPageSEO = (options: {
    title?: string
    description?: string
    image?: string
    url?: string
    type?: 'website' | 'article'
    publishedTime?: string
    modifiedTime?: string
    author?: string
    tags?: string[]
  }) => {
    // Configurar título con Nuxt SEO
    if (options.title) {
      useSeoMeta({
        title: options.title,
        ogTitle: options.title,
        twitterTitle: options.title
      })
    }

    // Configurar descripción
    if (options.description) {
      useSeoMeta({
        description: options.description,
        ogDescription: options.description,
        twitterDescription: options.description
      })
    }

    // Configurar imagen Open Graph
    if (options.image) {
      useSeoMeta({
        ogImage: options.image,
        twitterImage: options.image,
        twitterCard: 'summary_large_image'
      })
    }

    // Configurar URL canónica
    if (options.url) {
      useSeoMeta({
        ogUrl: options.url,
        canonical: options.url
      })
    }

    // Configurar tipo de contenido
    if (options.type) {
      useSeoMeta({
        ogType: options.type
      })
    }

    // Configurar fechas para artículos
    if (options.type === 'article') {
      if (options.publishedTime) {
        useSeoMeta({
          articlePublishedTime: options.publishedTime
        })
      }
      if (options.modifiedTime) {
        useSeoMeta({
          articleModifiedTime: options.modifiedTime
        })
      }
      if (options.author) {
        useSeoMeta({
          articleAuthor: options.author
        })
      }
      if (options.tags) {
        useSeoMeta({
          articleTag: options.tags
        })
      }
    }
  }

  /**
   * Configura SEO para códigos QR
   */
  const setQRSEO = (qrData: {
    title: string
    description: string
    url: string
    qrCode: string
  }) => {
    setPageSEO({
      title: `${qrData.title} - example.com`,
      description: qrData.description,
      image: qrData.qrCode,
      url: qrData.url,
      type: 'website'
    })

    // Agregar Schema.org para QR Code
    useSchemaOrg([
      {
        '@type': 'WebPage',
        name: qrData.title,
        description: qrData.description,
        url: qrData.url,
        image: {
          '@type': 'ImageObject',
          url: qrData.qrCode,
          width: 512,
          height: 512
        },
        mainEntity: {
          '@type': 'QRCode',
          name: qrData.title,
          description: qrData.description,
          url: qrData.url
        }
      }
    ])
  }

  /**
   * Configura SEO para la página principal
   */
  const setHomeSEO = () => {
    setPageSEO({
      title: 'example.com - Códigos QR Dinámicos',
      description: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita. Redirige a cualquier URL y obtén estadísticas detalladas de visitas. Sin límites, sin costos.',
      image: 'https://www.example.com/icon-512x512.png',
      url: 'https://www.example.com',
      type: 'website'
    })

    // Schema.org para la página principal
    useSchemaOrg([
      {
        '@type': 'WebSite',
        name: 'example.com',
        url: 'https://www.example.com',
        description: 'Plataforma para crear y gestionar códigos QR dinámicos',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://www.example.com/search?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'SoftwareApplication',
        name: 'example.com QR Generator',
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        description: 'Generador de códigos QR dinámicos',
        url: 'https://www.example.com',
        image: {
          '@type': 'ImageObject',
          url: 'https://www.example.com/icon-512x512.png',
          width: 512,
          height: 512
        },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        }
      }
    ])
  }

  /**
   * Configura SEO para páginas de autenticación
   */
  const setAuthSEO = (page: 'login' | 'register' | 'forgot-password') => {
    const titles = {
      login: 'Iniciar Sesión - example.com',
      register: 'Registrarse - example.com',
      'forgot-password': 'Recuperar Contraseña - example.com'
    }

    const descriptions = {
      login: 'Inicia sesión en tu cuenta de example.com para gestionar tus códigos QR',
      register: 'Crea tu cuenta gratuita en example.com y comienza a generar códigos QR',
      'forgot-password': 'Recupera el acceso a tu cuenta de example.com'
    }

    setPageSEO({
      title: titles[page],
      description: descriptions[page],
      type: 'website'
    })
  }

  /**
   * Configura SEO para páginas legales
   */
  const setLegalSEO = (page: 'terms' | 'privacy' | 'cookies') => {
    const titles = {
      terms: 'Términos y Condiciones - example.com',
      privacy: 'Política de Privacidad - example.com',
      cookies: 'Política de Cookies - example.com'
    }

    const descriptions = {
      terms: 'Términos y condiciones de uso de example.com',
      privacy: 'Política de privacidad y protección de datos de example.com',
      cookies: 'Política de cookies y tecnologías de seguimiento de example.com'
    }

    setPageSEO({
      title: titles[page],
      description: descriptions[page],
      type: 'website'
    })
  }

  return {
    setPageSEO,
    setQRSEO,
    setHomeSEO,
    setAuthSEO,
    setLegalSEO
  }
}
