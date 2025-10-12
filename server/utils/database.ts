import mongoose from 'mongoose'

// Configuración de la conexión a MongoDB
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ulink'

// Opciones de conexión
const connectionOptions = {
  maxPoolSize: 10, // Mantener hasta 10 conexiones socket
  serverSelectionTimeoutMS: 5000, // Mantener intentando enviar operaciones por 5 segundos
  socketTimeoutMS: 45000, // Cerrar sockets después de 45 segundos de inactividad
  family: 4, // Usar IPv4, omitir IPv6
  retryWrites: true,
  w: 'majority'
}

// Cache de conexión para evitar múltiples conexiones en desarrollo
let cached = (global as any).mongoose

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null }
}

/**
 * Conecta a MongoDB Atlas usando Mongoose
 * Reutiliza la conexión existente si ya está establecida
 */
export async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, connectionOptions).then((mongoose) => {
      console.log('✅ Connected to MongoDB Atlas')
      return mongoose
    })
  }

  try {
    cached.conn = await cached.promise
  } catch (e) {
    cached.promise = null
    console.error('❌ Error connecting to MongoDB:', e)
    throw e
  }

  return cached.conn
}

/**
 * Desconecta de MongoDB
 * Útil para tests o cierre de aplicación
 */
export async function disconnectFromDatabase() {
  if (cached.conn) {
    await mongoose.disconnect()
    cached.conn = null
    cached.promise = null
    console.log('🔌 Disconnected from MongoDB')
  }
}

/**
 * Verifica el estado de la conexión
 */
export function getDatabaseConnectionStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting'
  }
  
  return {
    status: states[mongoose.connection.readyState as keyof typeof states],
    host: mongoose.connection.host,
    name: mongoose.connection.name
  }
}

/**
 * Maneja eventos de conexión
 */
mongoose.connection.on('connected', () => {
  console.log('🟢 Mongoose connected to MongoDB')
})

mongoose.connection.on('error', (err) => {
  console.error('🔴 Mongoose connection error:', err)
})

mongoose.connection.on('disconnected', () => {
  console.log('🟡 Mongoose disconnected from MongoDB')
})

// Cierre elegante de la conexión
process.on('SIGINT', async () => {
  await mongoose.connection.close()
  console.log('🛑 Mongoose connection closed through app termination')
  process.exit(0)
})

export default mongoose
