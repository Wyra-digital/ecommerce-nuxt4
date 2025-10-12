import type { Document } from 'mongoose';
import mongoose, { Schema } from 'mongoose'

export interface IQRCode extends Document {
  code: string
  originalUrl: string
  title?: string
  description?: string
  userId?: mongoose.Types.ObjectId
  visits: number
  googleAnalyticsId?: string
  isActive: boolean
  expiresAt?: Date
  lastVisitedAt?: Date
  createdAt: Date
  updatedAt: Date
}

const qrCodeSchema = new Schema<IQRCode>({
  code: {
    type: String,
    required: true,
    unique: true,
    index: true,
    trim: true,
    minlength: 3,
    maxlength: 10
  },
  originalUrl: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: function(v: string) {
        try {
          new URL(v)
          return true
        } catch {
          return false
        }
      },
      message: 'Por favor ingresa una URL válida'
    }
  },
  title: {
    type: String,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    trim: true,
    maxlength: 500
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  visits: {
    type: Number,
    default: 0,
    min: 0
  },
  googleAnalyticsId: {
    type: String,
    trim: true,
    maxlength: 20,
    match: [/^G-[A-Z0-9]+$/, 'ID de Google Analytics inválido']
  },
  isActive: {
    type: Boolean,
    default: true,
    index: true
  },
  expiresAt: {
    type: Date,
    index: { expireAfterSeconds: 0 }
  },
  lastVisitedAt: {
    type: Date,
    index: true
  }
}, {
  timestamps: true
})

// Índices compuestos para optimizar consultas
qrCodeSchema.index({ code: 1, isActive: 1 })
qrCodeSchema.index({ userId: 1, createdAt: -1 })
qrCodeSchema.index({ userId: 1, isActive: 1, createdAt: -1 })
qrCodeSchema.index({ visits: -1 })
qrCodeSchema.index({ expiresAt: 1 })

export const QRCode = mongoose.model<IQRCode>('QRCode', qrCodeSchema)
