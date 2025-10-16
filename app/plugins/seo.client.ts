export default defineNuxtPlugin(() => {
  // Configuración SEO global para example.com
  useSeoMeta({
    // Meta tags básicos
    title: 'example.com - Códigos QR Dinámicos',
    description: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita. Redirige a cualquier URL y obtén estadísticas detalladas de visitas. Sin límites, sin costos.',
    
    // Open Graph
    ogTitle: 'example.com - Códigos QR Dinámicos',
    ogDescription: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita. Redirige a cualquier URL y obtén estadísticas detalladas de visitas.',
    ogImage: 'https://www.example.com/og-image.png',
    ogUrl: 'https://www.example.com',
    ogType: 'website',
    ogSiteName: 'example.com',
    
    // Twitter Card
    twitterCard: 'summary_large_image',
    twitterTitle: 'example.com - Códigos QR Dinámicos',
    twitterDescription: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita.',
    twitterImage: 'https://www.example.com/og-image.png',
    
    // Meta adicionales
    author: 'example.com',
    robots: 'index, follow',
    language: 'es',
    'geo.region': 'ES',
    'geo.country': 'España',
    
    // Schema.org básico
    'application-name': 'example.com',
    'apple-mobile-web-app-title': 'example.com',
    
    // Viewport y mobile
    viewport: 'width=device-width, initial-scale=1.0',
    'mobile-web-app-capable': 'yes',
    'theme-color': '#00DC82'
  })

  // Schema.org global - Solo Organization
  useSchemaOrg([
    {
      '@type': 'Organization',
      name: 'example.com',
      url: 'https://www.example.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.example.com/logo.png',
        width: 512,
        height: 512
      },
      description: 'Plataforma para crear y gestionar códigos QR dinámicos',
      sameAs: [
        'https://twitter.com/example_com',
        'https://linkedin.com/company/example-com'
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: 'hello@example.com'
      }
    }
  ])
})
