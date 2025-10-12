# Esquema de Base de Datos - ulink.id

## 🗄️ Modelos de Datos

### 👤 Modelo User

```typescript
interface IUser extends Document {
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

#### Campos del Usuario
- **`_id`**: Identificador único del usuario
- **`email`**: Email del usuario (único, requerido)
- **`password`**: Contraseña hasheada con bcrypt
- **`name`**: Nombre completo del usuario (opcional)
- **`avatar`**: URL del avatar del usuario (opcional)
- **`qrAlerts`**: Preferencia para alertas de QR (opcional)
- **`promotional`**: Preferencia para emails promocionales (opcional)
- **`createdAt`**: Fecha de creación
- **`updatedAt`**: Fecha de última actualización

#### Validaciones
- Email único en la base de datos
- Email válido (formato)
- Contraseña mínimo 6 caracteres
- Nombre máximo 100 caracteres

### 📱 Modelo QRCode

```typescript
interface IQRCode extends Document {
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

#### Campos del QR Code
- **`_id`**: Identificador único del QR
- **`code`**: Código corto único (3-10 caracteres)
- **`userId`**: Referencia al usuario propietario (opcional para QRs anónimos)
- **`originalUrl`**: URL de destino (requerida)
- **`title`**: Título descriptivo (opcional)
- **`description`**: Descripción del QR (opcional)
- **`visits`**: Contador de visitas (inicia en 0)
- **`googleAnalyticsId`**: ID de Google Analytics (opcional)
- **`isActive`**: Estado activo/inactivo (por defecto: true)
- **`expiresAt`**: Fecha de expiración (opcional)
- **`lastVisitedAt`**: Fecha de última visita (opcional)
- **`createdAt`**: Fecha de creación
- **`updatedAt`**: Fecha de última actualización

#### Validaciones
- Código único en la base de datos
- URL válida (formato)
- Título máximo 100 caracteres
- Descripción máximo 500 caracteres
- Visitas mínimo 0

## 🔗 Relaciones

### User ↔ QRCode
- **Relación**: One-to-Many
- **Tipo**: Opcional (QRs anónimos no tienen usuario)
- **Campo**: `QRCode.userId` → `User._id`
- **Comportamiento**: 
  - Usuario puede tener múltiples QRs
  - QR puede no tener usuario (anónimo)
  - Al eliminar usuario, se eliminan sus QRs

## 📊 Índices Optimizados

### Índices de Usuario
```javascript
// Índice único en email
{ email: 1 }

// Índice en fecha de creación
{ createdAt: -1 }
```

### Índices de QR Code
```javascript
// Índice único en código
{ code: 1 }

// Índice compuesto para búsquedas eficientes
{ code: 1, isActive: 1 }

// Índice en usuario y fecha
{ userId: 1, createdAt: -1 }

// Índice en visitas (para rankings)
{ visits: -1 }

// Índice en expiración (TTL)
{ expiresAt: 1 }

// Índice en última visita
{ lastVisitedAt: 1 }
```

## 🚀 Optimizaciones de Performance

### Consultas Frecuentes
1. **Redirección QR**: `{ code: 1, isActive: 1 }`
2. **Lista de QRs del usuario**: `{ userId: 1, createdAt: -1 }`
3. **QRs más visitados**: `{ visits: -1 }`
4. **QRs expirados**: `{ expiresAt: 1 }`

### TTL (Time To Live)
- **QRs expirados**: Se eliminan automáticamente cuando `expiresAt` es menor a la fecha actual
- **Configuración**: `{ expiresAt: 1, expireAfterSeconds: 0 }`

## 🔒 Seguridad

### Validaciones de Datos
- **URLs**: Validación de formato y protocolos permitidos
- **Códigos QR**: Generación segura con nanoid
- **Contraseñas**: Hash con bcrypt (salt rounds: 12)
- **Emails**: Validación de formato y unicidad

### Protección contra Ataques
- **Inyección**: Mongoose ODM previene inyección NoSQL
- **XSS**: Sanitización de datos de entrada
- **CSRF**: Tokens JWT con expiración
- **Rate Limiting**: Límites por IP y usuario

## 📈 Métricas y Analytics

### Campos de Tracking
- **`visits`**: Contador de redirecciones
- **`lastVisitedAt`**: Timestamp de última visita
- **`googleAnalyticsId`**: ID para tracking avanzado

### Agregaciones Comunes
```javascript
// Estadísticas del usuario
{
  totalQRs: { $sum: 1 },
  totalVisits: { $sum: '$visits' },
  activeQRs: { $sum: { $cond: [{ $eq: ['$isActive', true] }, 1, 0] } },
  inactiveQRs: { $sum: { $cond: [{ $eq: ['$isActive', false] }, 1, 0] } }
}
```

## 🗂️ Estructura de Archivos

```
server/models/
├── User.ts              # Modelo de usuario
├── QRCode.ts            # Modelo de QR code
└── index.ts             # Exportaciones
```

## 🔧 Configuración de Base de Datos

### MongoDB Atlas
- **Cluster**: M0 (Gratuito)
- **Región**: Más cercana al usuario
- **Conexión**: URI de conexión segura
- **Backup**: Automático diario

### Mongoose
- **Conexión**: Singleton pattern
- **Validaciones**: Esquemas con validaciones
- **Middleware**: Pre/post hooks para validaciones
- **Índices**: Creados automáticamente

---

*Esquema de Base de Datos - ulink.id*
*Última actualización: 2025-01-12*
*Optimizado para performance y seguridad*
