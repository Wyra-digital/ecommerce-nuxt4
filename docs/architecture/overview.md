# Arquitectura del Sistema - ulink.id

## 🎯 Visión General

ulink.id es un sistema minimalista para crear códigos QR dinámicos con redirección. El objetivo es mantener la simplicidad y el minimalismo en cada aspecto del sistema.

## 🏗️ Arquitectura Técnica

### Stack Tecnológico
- **Frontend**: Nuxt 4 + Vue 3 + TypeScript
- **UI**: Shadcn-vue + Tailwind CSS
- **Backend**: Nuxt Server API
- **Base de Datos**: MongoDB Atlas + Mongoose
- **Autenticación**: JWT + cookies
- **OAuth**: Google OAuth 2.0
- **Correos**: Nodemailer + SMTP

### Estructura de Base de Datos

#### Modelo User
```typescript
interface User {
  _id: ObjectId
  email: string
  password: string (hasheada)
  name?: string
  avatar?: string
  qrAlerts?: boolean
  promotional?: boolean
  createdAt: Date
  updatedAt: Date
}
```

#### Modelo QRCode
```typescript
interface QRCode {
  _id: ObjectId
  code: string (único, corto)
  userId?: ObjectId (referencia a User)
  originalUrl: string
  title?: string
  description?: string
  visits: number (contador)
  googleAnalyticsId?: string (opcional)
  isActive: boolean
  expiresAt?: Date
  lastVisitedAt?: Date
  createdAt: Date
  updatedAt: Date
}
```

## 🔄 Flujo de Usuario

### 1. Usuario No Autenticado
1. Visita `ulink.id`
2. Ve formulario simple para crear QR
3. Introduce URL destino
4. Genera QR instantáneamente
5. Puede descargar QR sin registro
6. Para guardar QR → debe registrarse

### 2. Usuario Autenticado
1. Login en `ulink.id/auth/login`
2. Accede a `ulink.id/user/dashboard` para gestionar QR
3. Ve lista de sus QR creados
4. Puede crear nuevos QR
5. Ve estadísticas de visitas
6. Puede editar/eliminar QR
7. Accede a `ulink.id/user/profile` para gestionar perfil

### 3. Redirección
1. Usuario escanea QR o visita `ulink.id/[code]`
2. Sistema busca código en BD
3. Incrementa contador de visitas
4. Redirección inmediata a URL destino

## 🎨 Diseño UI/UX

### Principios de Diseño
- **Minimalismo**: Solo elementos esenciales
- **Simplicidad**: Máximo 3 clics para cualquier acción
- **Velocidad**: Carga instantánea, sin animaciones pesadas
- **Responsive**: Funciona perfectamente en móvil

### Páginas Principales

#### 1. Landing Page (`/`)
- Hero section con título simple
- Formulario de creación de QR (1 campo: URL)
- Botón "Crear QR" prominente
- Link a "Iniciar sesión" discreto

#### 2. Autenticación (`/auth/`)
- **Login** (`/auth/login`): Formulario email + contraseña
- **Registro** (`/auth/register`): Formulario email + contraseña + confirmación
- **Recuperar contraseña** (`/auth/forgot-password`): Formulario email
- **Reset de contraseña** (`/auth/reset-password`): Formulario con token

#### 3. Panel de Usuario (`/user/`)
- **Dashboard** (`/user/dashboard`): 
  - Header con logout
  - Lista de QR con:
    - Código corto
    - URL destino
    - Número de visitas
    - Fecha de creación
    - Acciones (editar/eliminar)
  - Botón "Crear nuevo QR"
- **Perfil** (`/user/profile`):
  - Información del usuario
  - Cambiar contraseña
  - Configuraciones

#### 4. Redirección (`/[code]`)
- Página de carga mínima (opcional)
- Redirección automática
- Fallback si código no existe

## 📧 Sistema de Correos

### Plantillas HTML
- **Bienvenida**: Email de confirmación para nuevos usuarios
- **Reset de Contraseña**: Enlace seguro para recuperar cuenta
- **Verificación de Email**: Código de confirmación
- **Notificación de QR**: Alertas de hitos de visitas
- **Contraseña Cambiada**: Confirmación de cambios de seguridad

### Configuración SMTP
- **Proveedor**: IONOS SMTP
- **Servidor**: smtp.ionos.es
- **Puerto**: 587 (TLS)
- **Autenticación**: Requerida
- **Plantillas**: Diseño consistente con la aplicación
- **Envío**: Asíncrono y seguro
- **Logs**: Para debugging y monitoreo

## 🔒 Consideraciones de Seguridad

### Validación de URLs
- Whitelist de dominios permitidos
- Validación de formato URL
- Protección contra XSS

### Rate Limiting
- Límite de QR por usuario
- Límite de requests por IP
- Protección contra spam

### Autenticación
- JWT con expiración
- Refresh tokens
- Cookies httpOnly

### Seguridad de Correos
- Tokens de reset con expiración
- Validación de enlaces seguros
- Protección contra ataques de fuerza bruta

## 📊 Métricas de Éxito

### Técnicas
- Tiempo de redirección < 200ms
- Uptime > 99.9%
- Carga de página < 1s

### Negocio
- Facilidad de uso (tiempo para crear QR < 30s)
- Retención de usuarios
- Número de QR creados por usuario

---

*Documento de arquitectura - ulink.id*
*Última actualización: 2025-01-12*
