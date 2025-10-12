# Configuración SEO - ulink.id

## 📋 **Resumen**

ulink.id está optimizado para SEO utilizando [Nuxt SEO](https://nuxtseo.com/) con configuración completa de metadatos, Open Graph, Twitter Cards, Schema.org, sitemap y robots.txt.

## 🛠️ **Configuración Implementada**

### **Módulos SEO Instalados**
- `@nuxtjs/seo` - Módulo principal que incluye todos los submódulos
- **Robots**: Control de crawlers y indexación
- **Sitemap**: Generación automática de sitemap XML
- **OG Image**: Generación de imágenes Open Graph
- **Schema.org**: Marcado estructurado para motores de búsqueda
- **SEO Utils**: Utilidades adicionales de SEO

### **Configuración del Sitio**
```typescript
// nuxt.config.ts
site: {
  url: 'https://ulink.id',
  name: 'ulink.id - Códigos QR Dinámicos',
  description: 'Crea, gestiona y comparte códigos QR dinámicos de forma gratuita...',
  defaultLocale: 'es',
  indexable: true
}
```

### **Configuración de Robots.txt**
```typescript
robots: {
  rules: [
    {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/user/', '/auth/']
    }
  ],
  sitemap: 'https://ulink.id/sitemap.xml'
}
```

### **Configuración de Sitemap**
- **Frecuencia de actualización**: Diaria
- **Prioridad**: 0.8
- **Cache**: 24 horas
- **Fuentes**: `/api/sitemap.xml`

## 🎯 **Composable useSEO**

### **Funciones Disponibles**

#### `setPageSEO(options)`
Configura SEO básico para cualquier página:
```typescript
const { setPageSEO } = useSEO()

setPageSEO({
  title: 'Mi Página - ulink.id',
  description: 'Descripción de la página',
  image: 'https://ulink.id/og-image.png',
  url: 'https://ulink.id/mi-pagina',
  type: 'website'
})
```

#### `setQRSEO(qrData)`
Configura SEO específico para códigos QR:
```typescript
const { setQRSEO } = useSEO()

setQRSEO({
  title: 'Mi QR Code',
  description: 'Descripción del QR',
  url: 'https://ulink.id/qr/abc123',
  qrCode: 'https://ulink.id/qr-image.png'
})
```

#### `setHomeSEO()`
Configura SEO para la página principal con Schema.org completo.

#### `setAuthSEO(page)`
Configura SEO para páginas de autenticación:
```typescript
setAuthSEO('login')    // Página de login
setAuthSEO('register') // Página de registro
setAuthSEO('forgot-password') // Recuperar contraseña
```

#### `setLegalSEO(page)`
Configura SEO para páginas legales:
```typescript
setLegalSEO('terms')   // Términos y condiciones
setLegalSEO('privacy') // Política de privacidad
setLegalSEO('cookies') // Política de cookies
```

## 📊 **Schema.org Implementado**

### **Organización**
```json
{
  "@type": "Organization",
  "name": "ulink.id",
  "url": "https://ulink.id",
  "logo": "https://ulink.id/icon.png",
  "description": "Plataforma para crear y gestionar códigos QR dinámicos"
}
```

### **Sitio Web**
```json
{
  "@type": "WebSite",
  "name": "ulink.id",
  "url": "https://ulink.id",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://ulink.id/search?q={search_term_string}"
  }
}
```

### **Aplicación de Software**
```json
{
  "@type": "SoftwareApplication",
  "name": "ulink.id QR Generator",
  "applicationCategory": "WebApplication",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
```

## 🖼️ **Open Graph y Twitter Cards**

### **Configuración Automática**
- **Imágenes OG**: 1200x630px generadas automáticamente
- **Twitter Cards**: `summary_large_image`
- **Metadatos**: Título, descripción, imagen y URL

### **Imágenes por Defecto**
- **Favicon**: `favicon.ico` (16x16, 32x32, 48x48)
- **Apple Touch Icon**: `apple-touch-icon.png` (180x180)
- **PWA Icons**: Múltiples tamaños (64x64 a 512x512)
- **OG Image**: Generada dinámicamente

## 🔍 **Optimizaciones SEO**

### **URLs Canónicas**
- Redirección automática a URLs canónicas
- Prevención de contenido duplicado

### **Metadatos Dinámicos**
- Títulos únicos por página
- Descripciones optimizadas
- Imágenes específicas por contenido

### **Estructura de Datos**
- Schema.org completo
- Marcado JSON-LD
- Datos estructurados para QR codes

## 📈 **Métricas SEO**

### **Puntuaciones Objetivo**
- **Lighthouse SEO**: 95+
- **Core Web Vitals**: Optimizado
- **Mobile-Friendly**: 100%
- **Schema.org**: Validado

### **Herramientas de Validación**
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)

## 🚀 **Implementación en Páginas**

### **Página Principal**
```vue
<script setup>
const { setHomeSEO } = useSEO()
setHomeSEO()
</script>
```

### **Página de QR**
```vue
<script setup>
const { setQRSEO } = useSEO()
const qrData = {
  title: 'Mi QR Code',
  description: 'Descripción del QR',
  url: 'https://ulink.id/qr/abc123',
  qrCode: 'https://ulink.id/qr-image.png'
}
setQRSEO(qrData)
</script>
```

### **Páginas de Autenticación**
```vue
<script setup>
const { setAuthSEO } = useSEO()
setAuthSEO('login')
</script>
```

## 📋 **Checklist SEO**

### **✅ Implementado**
- [x] Módulo Nuxt SEO instalado
- [x] Configuración de sitio completa
- [x] Robots.txt optimizado
- [x] Sitemap XML automático
- [x] Open Graph configurado
- [x] Twitter Cards configuradas
- [x] Schema.org implementado
- [x] Composable useSEO creado
- [x] Metadatos dinámicos
- [x] URLs canónicas
- [x] Imágenes optimizadas

### **🔄 En Progreso**
- [ ] Validación con herramientas SEO
- [ ] Optimización de Core Web Vitals
- [ ] Pruebas de rendimiento

### **📋 Pendiente**
- [ ] Implementación en todas las páginas
- [ ] Pruebas de validación
- [ ] Monitoreo de rankings

## 🔗 **Enlaces Útiles**

- [Documentación Nuxt SEO](https://nuxtseo.com/)
- [Google Search Console](https://search.google.com/search-console)
- [Schema.org Validator](https://validator.schema.org/)
- [Open Graph Debugger](https://developers.facebook.com/tools/debug/)

---

*Configuración SEO completada el 2025-01-12*
*Sistema optimizado para motores de búsqueda y redes sociales*
