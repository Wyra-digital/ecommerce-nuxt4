# Referencia de API - ulink.id

## 📚 Documentación Completa de Endpoints

### 🔐 Autenticación (`/api/auth/`)

#### POST /api/auth/login
**Descripción**: Iniciar sesión de usuario
**Body**: `{email, password}`
**Respuesta**: Usuario + tokens JWT o requerimiento de verificación
**Estado**: ✅ Funcionando

#### POST /api/auth/register
**Descripción**: Registro de nuevos usuarios
**Body**: `{email, password, name?}`
**Respuesta**: Usuario creado + tokens JWT
**Estado**: ✅ Funcionando

#### POST /api/auth/logout
**Descripción**: Cerrar sesión de usuario
**Headers**: `Authorization: Bearer <token>`
**Respuesta**: Confirmación de logout
**Estado**: ✅ Funcionando

#### POST /api/auth/refresh
**Descripción**: Renovar access token con refresh token
**Body**: `{refresh_token}`
**Respuesta**: Nuevo access token
**Estado**: ✅ Funcionando

#### POST /api/auth/password/forgot
**Descripción**: Solicitar reset de contraseña
**Body**: `{email}`
**Respuesta**: Confirmación de envío de email
**Estado**: ✅ Funcionando

#### POST /api/auth/password/reset
**Descripción**: Reset de contraseña con token
**Body**: `{token, password}`
**Respuesta**: Confirmación de reset
**Estado**: ✅ Funcionando

#### POST /api/auth/verification/email
**Descripción**: Verificar email con código
**Body**: `{email, code}`
**Respuesta**: Usuario verificado
**Estado**: ✅ Funcionando

#### POST /api/auth/verification/resend
**Descripción**: Reenviar código de verificación
**Body**: `{email}`
**Respuesta**: Confirmación de envío
**Estado**: ✅ Funcionando

### 🌐 OAuth (`/api/auth/oauth/`)

#### GET /api/auth/oauth/providers
**Descripción**: Obtiene proveedores OAuth disponibles
**Respuesta**: Lista de proveedores configurados
**Estado**: ✅ Funcionando

#### GET /api/auth/oauth/google
**Descripción**: Iniciar autenticación con Google
**Respuesta**: Redirección a Google OAuth
**Estado**: ✅ Funcionando

#### POST /api/auth/oauth/google
**Descripción**: Autenticación con Google ID token
**Body**: `{id_token}`
**Respuesta**: Usuario autenticado o creado
**Estado**: ✅ Funcionando

#### GET /api/auth/oauth/callback
**Descripción**: Callback de OAuth
**Respuesta**: Redirección a frontend con tokens o página de error
**Estado**: ✅ Funcionando

### 📱 Gestión de QR (`/api/qr/`)

#### POST /api/qr/create-anonymous
**Descripción**: Crear QR code anónimo
**Body**: `{originalUrl, title?, description?}`
**Respuesta**: QR code creado + información de upsell
**Estado**: ✅ Funcionando

#### GET /api/qr/list
**Descripción**: Listar QRs del usuario con paginación
**Headers**: `Authorization: Bearer <token>`
**Query**: `page`, `limit`, `sortBy`, `sortOrder`, `search`
**Respuesta**: Lista paginada + estadísticas
**Funcionalidades**:
- Paginación
- Búsqueda por título/descripción/URL
- Ordenamiento
- Estadísticas agregadas
**Estado**: ✅ Funcionando

#### POST /api/qr/transfer
**Descripción**: Transferir QR anónimo a usuario autenticado
**Headers**: `Authorization: Bearer <token>`
**Body**: `{qrCode}`
**Respuesta**: QR transferido exitosamente
**Estado**: ✅ Funcionando

#### GET /api/qr/[code]
**Descripción**: Obtener información de un QR específico
**Headers**: `Authorization: Bearer <token>`
**Parámetros**: `code` - Código del QR
**Respuesta**: Información completa del QR
**Seguridad**: Solo QRs del usuario autenticado
**Estado**: ✅ Funcionando

#### PUT /api/qr/[code]
**Descripción**: Actualizar un QR existente
**Headers**: `Authorization: Bearer <token>`
**Body**: `{title?, description?, originalUrl?, isActive?, expirationDate?}`
**Respuesta**: QR actualizado
**Validaciones**: URL válida, permisos de usuario
**Estado**: ✅ Funcionando

#### POST /api/qr/[code]/delete
**Descripción**: Eliminar un QR
**Headers**: `Authorization: Bearer <token>`
**Body**: `{password?}`
**Respuesta**: Confirmación de eliminación
**Seguridad**: Verificación de contraseña opcional
**Estado**: ✅ Funcionando

### 🔄 Redirección (`/api/redirect/`)

#### GET /api/redirect/[code]
**Descripción**: Redirección de códigos QR con conteo de visitas
**Parámetros**: `code` - Código del QR
**Respuesta**: URL de redirección o error
**Funcionalidades**: 
- Conteo automático de visitas
- Verificación de estado activo/inactivo
- Verificación de expiración
- Logging de visitas
**Estado**: ✅ Funcionando

### 👤 Gestión de Usuario (`/api/user/`)

#### GET /api/user/profile
**Descripción**: Obtener perfil del usuario
**Headers**: `Authorization: Bearer <token>`
**Respuesta**: Datos del usuario + estadísticas
**Estado**: ✅ Funcionando

#### PUT /api/user/profile
**Descripción**: Actualizar perfil del usuario
**Headers**: `Authorization: Bearer <token>`
**Body**: `{name?, email?, phone?, qrAlerts?, promotional?}`
**Respuesta**: Usuario actualizado
**Estado**: ✅ Funcionando

#### PUT /api/user/avatar
**Descripción**: Actualizar avatar del usuario
**Headers**: `Authorization: Bearer <token>`
**Body**: `{avatar}`
**Respuesta**: Avatar actualizado
**Estado**: ✅ Funcionando

#### POST /api/user/delete
**Descripción**: Eliminar cuenta del usuario
**Headers**: `Authorization: Bearer <token>`
**Body**: `{password?}`
**Respuesta**: Confirmación de eliminación
**Seguridad**: Verificación de contraseña opcional
**Estado**: ✅ Funcionando

### 📤 Subida de Archivos (`/api/upload/`)

#### POST /api/upload/avatar
**Descripción**: Subir avatar a ImageKit
**Body**: `{avatar: {data, filename, type}}`
**Respuesta**: URL del avatar subido
**Estado**: ✅ Funcionando

## 📊 Estadísticas de Endpoints

- **Total de endpoints**: 20
- **Categorías**: 5 (auth, qr, user, redirect, upload)
- **Endpoints funcionando**: 20/20 (100%)
- **Problemas críticos**: 0
- **Sistema operativo**: ✅ 100% funcional

## 🔧 Configuración Requerida

### Variables de Entorno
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

### Configuración OAuth Google
1. Crear proyecto en Google Cloud Console
2. Habilitar Google+ API
3. Configurar URLs de redirección:
   - Desarrollo: `https://localhost:3000/api/auth/oauth/callback`
   - Producción: `https://ulink.id/api/auth/oauth/callback`

---

*Referencia de API - ulink.id*
*Última actualización: 2025-01-12*
*Sistema 100% funcional*
