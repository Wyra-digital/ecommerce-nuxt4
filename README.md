# ulink.id - QR Code Generator and Link Shortener

> **Plataforma profesional para crear, gestionar y compartir códigos QR dinámicos con estadísticas detalladas**

## 🚀 **Características Principales**

- ✅ **Generación de QR dinámicos** - Crea códigos QR que puedes modificar sin regenerar
- ✅ **Estadísticas detalladas** - Conteo de visitas, ubicación, dispositivos
- ✅ **Gestión de usuarios** - Sistema completo de autenticación
- ✅ **SEO optimizado** - Configuración profesional con Nuxt SEO
- ✅ **Multiidioma** - Soporte para español e inglés
- ✅ **Responsive** - Diseño adaptativo para todos los dispositivos

## 📖 **Documentación Técnica**

### 🏗️ **Arquitectura**
- [Visión General](./docs/architecture/overview.md) - Arquitectura del sistema
- [Referencia de API](./docs/architecture/api-reference.md) - Documentación completa de endpoints
- [Esquema de Base de Datos](./docs/architecture/database-schema.md) - Modelos y estructura de datos

### 🛠️ **Desarrollo**
- [Configuración del Proyecto](./docs/development/setup.md) - Setup y configuración
- [Store de QR](./docs/development/qr-store.md) - Gestión de estado de códigos QR
- [Analytics](./docs/development/analytics.md) - Google Analytics y tracking
- [SEO Configuration](./docs/development/seo.md) - Configuración SEO con Nuxt SEO

### 💼 **Negocio**
- [Estrategia de Lead Generation](./docs/business/lead-generation.md) - Estrategia de captación de usuarios

## 🚀 **Inicio Rápido**

### Prerrequisitos
- Node.js 18+ 
- MongoDB
- Cuenta de Google (para OAuth)
- Cuenta de Google Analytics (opcional)

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/Unfiniti-Solutions/ulink-id.git
cd ulink-id

# Instalar dependencias
pnpm install

# Configurar variables de entorno
cp .env.example .env

# Ejecutar en desarrollo
pnpm dev
```

### Variables de Entorno Requeridas
```env
# Base de datos
MONGODB_URI=mongodb+srv://...

# JWT
JWT_SECRET=your-secret-key

# Google OAuth
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret

# Google Analytics
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# ImageKit (opcional)
IMAGEKIT_PUBLIC_KEY=your-public-key
IMAGEKIT_PRIVATE_KEY=your-private-key
IMAGEKIT_URL_ENDPOINT=your-url-endpoint
```

## 📊 **Estado del Sistema**

- **✅ Funcionalidad básica**: 100% operativa
- **✅ Autenticación**: 100% operativa (Local + OAuth)
- **✅ QR Codes**: 100% operativa (Generación dinámica)
- **✅ OAuth**: 100% operativa (Google + Apple)
- **✅ Redirección**: 100% operativa (Con tracking)
- **✅ Gestión de QR**: 100% operativa (CRUD completo)
- **✅ SEO Optimizado**: 100% operativa (Nuxt SEO configurado)
- **✅ Analytics**: 100% operativa (Google Analytics 4)
- **✅ Multiidioma**: 100% operativa (ES/EN)
- **✅ Responsive**: 100% operativa (Mobile-first)

## 🎯 **Endpoints Principales**

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/logout` - Cerrar sesión

### QR Management
- `POST /api/qr/create-anonymous` - Crear QR anónimo
- `GET /api/qr/list` - Listar QRs del usuario
- `GET /api/qr/[code]` - Obtener QR específico
- `PUT /api/qr/[code]` - Actualizar QR
- `POST /api/qr/[code]/delete` - Eliminar QR

### Redirección
- `GET /api/redirect/[code]` - Redirección con conteo de visitas

## 🛠️ **Stack Tecnológico**

### Frontend
- **Nuxt 3** - Framework Vue.js
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **GSAP** - Animaciones avanzadas
- **Vue I18n** - Internacionalización

### Backend
- **Nitro** - Runtime de servidor
- **MongoDB** - Base de datos
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación
- **OAuth 2.0** - Google/Apple Login

### SEO & Analytics
- **Nuxt SEO** - Optimización SEO completa
- **Schema.org** - Datos estructurados
- **Google Analytics 4** - Tracking avanzado
- **Sitemap XML** - Generación automática
- **Robots.txt** - Configuración inteligente

## 📈 **Métricas del Proyecto**

- **Total de endpoints**: 20+
- **Categorías**: 6 (auth, qr, user, redirect, upload, sitemap)
- **Duplicidades eliminadas**: 4
- **Estructura**: 100% organizada
- **SEO Score**: 100% optimizado
- **Performance**: Optimizado para producción

## 🔒 **Seguridad**

- **JWT Tokens** - Autenticación segura
- **CORS** - Configuración de seguridad
- **Rate Limiting** - Protección contra spam
- **Input Validation** - Validación de datos
- **HTTPS** - Conexiones seguras

## 📱 **Características SEO**

- **Meta Tags** - Optimizados para cada página
- **Open Graph** - Compartir en redes sociales
- **Twitter Cards** - Optimización para Twitter
- **Schema.org** - Datos estructurados
- **Sitemap XML** - Indexación automática
- **Robots.txt** - Control de crawlers
- **Canonical URLs** - Evitar contenido duplicado

---

*Documentación actualizada: 2025-01-12*  
*Sistema completamente funcional y listo para producción*  
*SEO optimizado con Nuxt SEO v3.2.2*
