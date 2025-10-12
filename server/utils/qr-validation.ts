/**
 * Utilidades de validación para códigos QR
 */

/**
 * Valida el formato de un código QR
 * @param code - El código a validar
 * @returns true si el código es válido, false en caso contrario
 */
export function isValidQRCode(code: string): boolean {
  if (!code || typeof code !== 'string') {
    return false
  }

  // El código debe tener entre 3 y 10 caracteres
  if (code.length < 3 || code.length > 10) {
    return false
  }

  // Solo puede contener caracteres alfanuméricos
  const alphanumericRegex = /^[a-zA-Z0-9]+$/
  if (!alphanumericRegex.test(code)) {
    return false
  }

  return true
}

/**
 * Valida una URL
 * @param url - La URL a validar
 * @returns true si la URL es válida, false en caso contrario
 */
export function isValidURL(url: string): boolean {
  if (!url || typeof url !== 'string') {
    return false
  }

  try {
    const urlObj = new URL(url)
    // Validar que el protocolo sea http o https
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:'
  } catch {
    return false
  }
}

/**
 * Sanitiza un código QR para evitar inyecciones
 * @param code - El código a sanitizar
 * @returns El código sanitizado
 */
export function sanitizeQRCode(code: string): string {
  if (!code || typeof code !== 'string') {
    return ''
  }

  // Eliminar caracteres no alfanuméricos y limitar longitud
  return code
    .replace(/[^a-zA-Z0-9]/g, '')
    .substring(0, 10)
}

/**
 * Valida los datos de creación de un QR
 * @param data - Los datos a validar
 * @returns Objeto con el resultado de la validación
 */
export function validateQRCreationData(data: {
  originalUrl: string
  title?: string
  description?: string
}): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  // Validar URL
  if (!data.originalUrl) {
    errors.push('URL es requerida')
  } else if (!isValidURL(data.originalUrl)) {
    errors.push('URL inválida')
  }

  // Validar título (opcional)
  if (data.title && data.title.length > 100) {
    errors.push('El título no puede tener más de 100 caracteres')
  }

  // Validar descripción (opcional)
  if (data.description && data.description.length > 500) {
    errors.push('La descripción no puede tener más de 500 caracteres')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

/**
 * Valida los datos de actualización de un QR
 * @param data - Los datos a validar
 * @returns Objeto con el resultado de la validación
 */
export function validateQRUpdateData(data: {
  originalUrl?: string
  title?: string
  description?: string
  isActive?: boolean
  expiresAt?: string
}): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  // Validar URL si se proporciona
  if (data.originalUrl && !isValidURL(data.originalUrl)) {
    errors.push('URL inválida')
  }

  // Validar título si se proporciona
  if (data.title && data.title.length > 100) {
    errors.push('El título no puede tener más de 100 caracteres')
  }

  // Validar descripción si se proporciona
  if (data.description && data.description.length > 500) {
    errors.push('La descripción no puede tener más de 500 caracteres')
  }

  // Validar isActive si se proporciona
  if (data.isActive !== undefined && typeof data.isActive !== 'boolean') {
    errors.push('isActive debe ser un valor booleano')
  }

  // Validar expiresAt si se proporciona
  if (data.expiresAt) {
    const expirationDate = new Date(data.expiresAt)
    if (isNaN(expirationDate.getTime())) {
      errors.push('Fecha de expiración inválida')
    } else if (expirationDate < new Date()) {
      errors.push('La fecha de expiración debe ser futura')
    }
  }

  return {
    valid: errors.length === 0,
    errors
  }
}

