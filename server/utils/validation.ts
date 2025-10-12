import { z } from 'zod'

// Esquemas de autenticación
export const RegisterSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2).max(50).optional(),
  promotional: z.boolean().optional().default(false)
})

export const LoginSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase(),
  password: z.string().min(1, 'Password is required')
})

export const RefreshTokenSchema = z.object({
  refresh_token: z.string().min(1, 'Refresh token is required')
})

export const EmailVerificationSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase(),
  code: z.string().length(6, 'Verification code must be 6 digits')
})

export const ForgotPasswordSchema = z.object({
  email: z.string().email('Invalid email format').toLowerCase()
})

export const ResetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  password: z.string().min(6, 'Password must be at least 6 characters')
})

// Esquemas para QR Codes
export const CreateQRCodeSchema = z.object({
  originalUrl: z.string().url('Invalid URL format'),
  title: z.string().min(1).max(100).optional(),
  description: z.string().min(1).max(500).optional(),
  code: z.string().min(3).max(10).optional(),
  googleAnalyticsId: z.string().regex(/^G-[A-Z0-9]+$/, 'Invalid Google Analytics ID').optional()
})

export const UpdateQRCodeSchema = CreateQRCodeSchema.partial()

export const QRCodeSearchSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  search: z.string().optional()
})

// Esquemas de OAuth
export const GoogleOAuthSchema = z.object({
  id_token: z.string().min(1, 'Google ID token is required')
})

export const AppleOAuthSchema = z.object({
  id_token: z.string().min(1, 'Apple ID token is required'),
  client_id: z.string().optional(),
  user_data: z.object({
    name: z.object({
      firstName: z.string().optional(),
      lastName: z.string().optional()
    }).optional()
  }).optional()
})

// Validaciones comunes
export const ObjectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId format')

export const EmailSchema = z.string().email('Invalid email format').toLowerCase()

// Esquemas para búsquedas y filtros
export const PaginationSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20)
})

// Función helper para validar datos
export function validateData<T>(schema: z.ZodSchema<T>, data: unknown): { success: true; data: T } | { success: false; errors: string[] } {
  try {
    const validatedData = schema.parse(data)
    return { success: true, data: validatedData }
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = error.issues.map((err: z.ZodIssue) => `${err.path.join('.')}: ${err.message}`)
      return { success: false, errors }
    }
    return { success: false, errors: ['Unknown validation error'] }
  }
}
