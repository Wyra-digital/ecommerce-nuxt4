# Configuración del Proyecto - ulink.id

## ⚙️ Setup Inicial

### Prerrequisitos
- Node.js 18+ 
- npm o pnpm
- MongoDB Atlas (cuenta gratuita)
- Google Cloud Console (para OAuth)

### Instalación
```bash
# Clonar repositorio
git clone <repository-url>
cd ulink.id

# Instalar dependencias
npm install
# o
pnpm install

# Configurar variables de entorno
cp env.example .env
```

## 🔧 Variables de Entorno

### Archivo `.env`
```env
# Base de datos
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ulink

# JWT
JWT_SECRET=your-super-secret-jwt-key-here

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Google Analytics
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# ImageKit (opcional)
IMAGEKIT_PUBLIC_KEY=your-imagekit-public-key
IMAGEKIT_PRIVATE_KEY=your-imagekit-private-key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your-imagekit-id

# Entorno
NODE_ENV=development
```

## 🗄️ Configuración de Base de Datos

### MongoDB Atlas
1. **Crear cuenta** en [MongoDB Atlas](https://www.mongodb.com/atlas)
2. **Crear cluster** (M0 gratuito)
3. **Configurar acceso**:
   - Usuario de base de datos
   - Contraseña segura
   - IP whitelist (0.0.0.0/0 para desarrollo)
4. **Obtener URI** de conexión
5. **Configurar** en `.env` como `MONGODB_URI`

### Estructura de Base de Datos
```javascript
// Colecciones principales
ulink/
├── users/           # Usuarios registrados
├── qrcodes/         # Códigos QR
└── sessions/        # Sesiones (opcional)
```

## 🔐 Configuración OAuth

### Google OAuth
1. **Google Cloud Console**:
   - Crear proyecto
   - Habilitar Google+ API
   - Crear credenciales OAuth 2.0
2. **Configurar URLs de redirección**:
   - Desarrollo: `https://localhost:3000/api/auth/oauth/callback`
   - Producción: `https://ulink.id/api/auth/oauth/callback`
3. **Obtener credenciales**:
   - Client ID
   - Client Secret
4. **Configurar** en `.env`

## 📊 Google Analytics

### Configuración
1. **Google Analytics 4**:
   - Crear propiedad
   - Obtener Measurement ID (G-XXXXXXXXXX)
2. **Configurar** en `.env` como `GOOGLE_ANALYTICS_ID`
3. **Verificar** en `nuxt.config.ts`

## 🖼️ ImageKit (Opcional)

### Configuración
1. **Crear cuenta** en [ImageKit](https://imagekit.io)
2. **Obtener credenciales**:
   - Public Key
   - Private Key
   - URL Endpoint
3. **Configurar** en `.env`

## 🚀 Comandos de Desarrollo

### Desarrollo
```bash
# Ejecutar en modo desarrollo
npm run dev

# Ejecutar con hot reload
npm run dev -- --host

# Verificar tipos TypeScript
npm run type-check
```

### Producción
```bash
# Construir para producción
npm run build

# Ejecutar en producción
npm run start

# Preview de build
npm run preview
```

## 🧪 Testing

### Ejecutar Tests
```bash
# Tests unitarios
npm run test

# Tests de integración
npm run test:integration

# Coverage
npm run test:coverage
```

## 📦 Dependencias Principales

### Frontend
- **Nuxt 4**: Framework Vue.js
- **Vue 3**: Framework de componentes
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Framework CSS
- **Shadcn-vue**: Componentes UI

### Backend
- **Mongoose**: ODM para MongoDB
- **JWT**: Autenticación
- **bcryptjs**: Hash de contraseñas
- **nanoid**: Generación de IDs únicos

### Herramientas
- **ESLint**: Linting
- **Prettier**: Formateo de código
- **Husky**: Git hooks

## 🔍 Debugging

### Logs de Desarrollo
```bash
# Ver logs detallados
DEBUG=* npm run dev

# Logs específicos
DEBUG=ulink:* npm run dev
```

### Herramientas de Debug
- **Vue DevTools**: Extensión de navegador
- **MongoDB Compass**: GUI para base de datos
- **Postman**: Testing de API

## 🚀 Deployment

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Variables de entorno en Vercel
vercel env add MONGODB_URI
vercel env add JWT_SECRET
# ... etc
```

### Netlify
```bash
# Build command
npm run build

# Publish directory
.output/public
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "start"]
```

## 🔧 Troubleshooting

### Problemas Comunes

#### Error de conexión a MongoDB
```bash
# Verificar URI
echo $MONGODB_URI

# Verificar conectividad
mongosh "$MONGODB_URI"
```

#### Error de OAuth
- Verificar URLs de redirección
- Verificar credenciales
- Verificar configuración en Google Cloud Console

#### Error de JWT
- Verificar `JWT_SECRET`
- Verificar expiración de tokens
- Verificar headers de autorización

### Logs Útiles
```bash
# Logs de la aplicación
npm run dev 2>&1 | tee logs/app.log

# Logs de MongoDB
tail -f logs/mongodb.log

# Logs de errores
grep "ERROR" logs/app.log
```

## 📚 Recursos Adicionales

### Documentación
- [Nuxt 4 Docs](https://nuxt.com)
- [Vue 3 Docs](https://vuejs.org)
- [MongoDB Atlas](https://docs.atlas.mongodb.com)
- [Google OAuth](https://developers.google.com/identity)

### Comunidad
- [Discord de Nuxt](https://discord.gg/nuxt)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/nuxtjs)
- [GitHub Issues](https://github.com/nuxt/nuxt/issues)

---

*Configuración del Proyecto - ulink.id*
*Última actualización: 2025-01-12*
*Sistema listo para desarrollo y producción*
