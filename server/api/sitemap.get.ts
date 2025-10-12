export default defineSitemapEventHandler(async (e) => {
  // Páginas estáticas principales con dominio www
  const staticPages = [
    {
      loc: 'https://www.ulink.id/',
      lastmod: new Date().toISOString(),
      changefreq: 'daily',
      priority: 1.0
    },
    {
      loc: 'https://www.ulink.id/qr-generator',
      lastmod: new Date().toISOString(),
      changefreq: 'weekly',
      priority: 0.9
    },
    {
      loc: 'https://www.ulink.id/auth/login',
      lastmod: new Date().toISOString(),
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: 'https://www.ulink.id/auth/register',
      lastmod: new Date().toISOString(),
      changefreq: 'monthly',
      priority: 0.7
    },
    {
      loc: 'https://www.ulink.id/legal/terms',
      lastmod: new Date().toISOString(),
      changefreq: 'yearly',
      priority: 0.5
    },
    {
      loc: 'https://www.ulink.id/legal/privacy',
      lastmod: new Date().toISOString(),
      changefreq: 'yearly',
      priority: 0.5
    },
    {
      loc: 'https://www.ulink.id/legal/cookies',
      lastmod: new Date().toISOString(),
      changefreq: 'yearly',
      priority: 0.5
    }
  ]

  // Aquí podrías agregar páginas dinámicas de códigos QR públicos
  // Por ejemplo, si tienes códigos QR públicos que quieres indexar
  // const publicQRCodes = await getPublicQRCodes() // Implementar según tu lógica
  
  return staticPages
})
