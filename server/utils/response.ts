// Utilidades para respuestas estandarizadas de la API

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  errors?: string[]
  pagination?: PaginationInfo
  timestamp: string
}

export interface PaginationInfo {
  page: number
  limit: number
  total: number
  pages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface ErrorDetails {
  field?: string
  message: string
  code?: string
}

/**
 * Crea una respuesta exitosa estandarizada
 */
export function createSuccessResponse<T>(
  data: T,
  message?: string,
  pagination?: PaginationInfo
): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    pagination,
    timestamp: new Date().toISOString()
  }
}

/**
 * Crea una respuesta de error estandarizada
 */
export function createErrorResponse(
  message: string,
  errors?: string[] | ErrorDetails[],
  statusCode?: number
): ApiResponse {
  return {
    success: false,
    message,
    errors: Array.isArray(errors) ? errors.map(e => typeof e === 'string' ? e : e.message) : undefined,
    timestamp: new Date().toISOString()
  }
}

/**
 * Crea información de paginación
 */
export function createPaginationInfo(
  page: number,
  limit: number,
  total: number
): PaginationInfo {
  const pages = Math.ceil(total / limit)
  
  return {
    page,
    limit,
    total,
    pages,
    hasNext: page < pages,
    hasPrev: page > 1
  }
}

/**
 * Maneja errores de MongoDB/Mongoose
 */
export function handleMongoError(error: any): { message: string; errors?: string[] } {
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map((err: any) => err.message)
    return {
      message: 'Validation failed',
      errors
    }
  }
  
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0]
    return {
      message: 'Duplicate entry',
      errors: [`${field} already exists`]
    }
  }
  
  if (error.name === 'CastError') {
    return {
      message: 'Invalid ID format',
      errors: [`Invalid ${error.path}: ${error.value}`]
    }
  }
  
  return {
    message: error.message || 'Database error occurred'
  }
}

/**
 * Códigos de estado HTTP comunes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500
} as const

/**
 * Mensajes de error comunes
 */
export const ERROR_MESSAGES = {
  VALIDATION_FAILED: 'Validation failed',
  NOT_FOUND: 'Resource not found',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  DUPLICATE_ENTRY: 'Duplicate entry',
  INTERNAL_ERROR: 'Internal server error',
  INVALID_ID: 'Invalid ID format',
  MISSING_REQUIRED_FIELDS: 'Missing required fields'
} as const

/**
 * Wrapper para manejo de errores en endpoints
 */
export function withErrorHandling<T extends any[], R>(
  handler: (...args: T) => Promise<R>
) {
  return async (...args: T): Promise<R> => {
    try {
      return await handler(...args)
    } catch (error) {
      console.error('API Error:', error)
      
      if (error instanceof Error) {
        const mongoError = handleMongoError(error)
        throw createError({
          statusCode: HTTP_STATUS.BAD_REQUEST,
          statusMessage: mongoError.message,
          data: { errors: mongoError.errors }
        })
      }
      
      throw createError({
        statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        statusMessage: ERROR_MESSAGES.INTERNAL_ERROR
      })
    }
  }
}

/**
 * Valida que un ID sea un ObjectId válido
 */
export function validateObjectId(id: string, fieldName = 'id'): void {
  if (!/^[0-9a-fA-F]{24}$/.test(id)) {
    throw createError({
      statusCode: HTTP_STATUS.BAD_REQUEST,
      statusMessage: `Invalid ${fieldName} format`
    })
  }
}

/**
 * Extrae parámetros de paginación de la query
 */
export function extractPaginationParams(query: any): { page: number; limit: number } {
  const page = Math.max(1, parseInt(query.page) || 1)
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20))
  
  return { page, limit }
}

/**
 * Calcula el offset para MongoDB skip
 */
export function calculateOffset(page: number, limit: number): number {
  return (page - 1) * limit
}

/**
 * Formatea fechas para respuestas de API
 */
export function formatDate(date: Date): string {
  return date.toISOString()
}

/**
 * Sanitiza datos sensibles antes de enviar respuesta
 */
export function sanitizeUser(user: any) {
  const { password, __v, ...sanitized } = user.toObject ? user.toObject() : user
  return sanitized
}

export function sanitizeDriver(driver: any) {
  const { bank_details, __v, ...sanitized } = driver.toObject ? driver.toObject() : driver
  return {
    ...sanitized,
    bank_details: driver.bank_details ? { account_holder: driver.bank_details.account_holder } : undefined
  }
}

export function sanitizeTravelAgent(agent: any) {
  const { api_access, __v, ...sanitized } = agent.toObject ? agent.toObject() : agent
  return {
    ...sanitized,
    api_access: agent.api_access ? { enabled: agent.api_access.enabled } : undefined
  }
}

/**
 * Genera un código de referencia único
 */
export function generateReferenceCode(prefix: string, length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = prefix
  
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  
  return result
}
