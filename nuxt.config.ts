// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    'shadcn-nuxt',
    '@nuxtjs/i18n',
    '@pinia/nuxt',
    'v-gsap-nuxt',
    'nuxt-gtag',
    '@nuxtjs/seo',
  ],

  icon: {
    serverBundle: false,
    provider: 'iconify'
  },

  vgsap: {
    extraPlugins: {
      scrollTrigger: true,
      motionPath: true
    }
  },
  
  css: ['~/assets/css/tailwind.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: '',
    /**
     * Directory that the component lives in.
     * @default "./components/ui"
     */
    componentDir: './app/components/ui'
  },



  i18n: {
    locales: [
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' }
    ],
    defaultLocale: 'es',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false, // Desactivar detección automática
    langDir: 'locales'
  },

  // Configuración de Google Analytics
  gtag: {
    id: '',
    initMode: 'manual', // Modo manual para respetar consentimiento de cookies
    config: {
      page_title: 'example.com - Códigos QR Dinámicos',
      page_location: 'https://www.example.com'
    },
    initCommands: [
      // Configurar consent mode por defecto
      ['consent', 'default', {
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        ad_storage: 'denied',
        analytics_storage: 'denied',
        functionality_storage: 'denied',
        personalization_storage: 'denied',
        security_storage: 'denied',
        wait_for_update: 500,
      }]
    ]
  },

  // Configuración SEO con Nuxt SEO
  site: {
    url: 'https://www.example.com',
    name: 'example.com - Códigos QR Dinámicos',
    description: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita. Redirige a cualquier URL y obtén estadísticas detalladas de visitas.',
    defaultLocale: 'es'
  },

  // Configuración de robots
  robots: {
    indexable: true,
    disallow: ['/api/', '/admin/', '/user/'],
    sitemap: 'https://www.example.com/sitemap.xml'
  },

  // Configuración de sitemap - Automático
  sitemap: {
    // Nuxt SEO generará automáticamente el sitemap
  },

  // Configuración de Open Graph
  ogImage: {
    enabled: true,
    defaults: {
      width: 1200,
      height: 630,
      alt: 'example.com - Códigos QR Dinámicos'
    }
  },

  // Configuración de Schema.org
  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'example.com',
      url: 'https://www.example.com',
      logo: 'https://www.example.com/logo.png'
    }
  },

  runtimeConfig: {
    imagekitPublicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    imagekitPrivateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    imagekitUrlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
    public: {
      imagekitPublicKey: process.env.IMAGEKIT_PUBLIC_KEY,
      imagekitUrlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
    }
  },

})