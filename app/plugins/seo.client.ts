export default defineNuxtPlugin(() => {
  // Configuración SEO global para ulink.id
  useSeoMeta({
    // Meta tags básicos
    title: 'ulink.id - Códigos QR Dinámicos',
    description: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita. Redirige a cualquier URL y obtén estadísticas detalladas de visitas. Sin límites, sin costos.',
    
    // Open Graph
    ogTitle: 'ulink.id - Códigos QR Dinámicos',
    ogDescription: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita. Redirige a cualquier URL y obtén estadísticas detalladas de visitas.',
    ogImage: 'https://www.ulink.id/og-image.png',
    ogUrl: 'https://www.ulink.id',
    ogType: 'website',
    ogSiteName: 'ulink.id',
    
    // Twitter Card
    twitterCard: 'summary_large_image',
    twitterTitle: 'ulink.id - Códigos QR Dinámicos',
    twitterDescription: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita.',
    twitterImage: 'https://www.ulink.id/og-image.png',
    
    // Meta adicionales
    author: 'ulink.id',
    robots: 'index, follow',
    language: 'es',
    'geo.region': 'ES',
    'geo.country': 'España',
    
    // Schema.org básico
    'application-name': 'ulink.id',
    'apple-mobile-web-app-title': 'ulink.id',
    
    // Viewport y mobile
    viewport: 'width=device-width, initial-scale=1.0',
    'mobile-web-app-capable': 'yes',
    'theme-color': '#00DC82'
  })

  // Schema.org global - Solo Organization
  useSchemaOrg([
    {
      '@type': 'Organization',
      name: 'ulink.id',
      url: 'https://www.ulink.id',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.ulink.id/logo.png',
        width: 512,
        height: 512
      },
      description: 'Plataforma para crear y gestionar códigos QR dinámicos',
      sameAs: [
        'https://twitter.com/ulink_id',
        'https://linkedin.com/company/ulink-id'
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: 'hello@ulink.id'
      }
    }
  ])
})
