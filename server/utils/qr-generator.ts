import { nanoid } from 'nanoid'

/**
 * Genera un código único para QR
 * @param length Longitud del código (por defecto 6)
 * @returns Código único
 */
export function generateQRCode(length: number = 8): string {
  // Generar código alfanumérico sin guiones
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

/**
 * Valida si un código QR es válido
 * @param code Código a validar
 * @returns true si es válido
 */
export function isValidQRCode(code: string): boolean {
  // Solo letras y números (sin guiones)
  const regex = /^[a-zA-Z0-9]+$/
  return regex.test(code) && code.length >= 3 && code.length <= 10
}

/**
 * Genera un código QR personalizado
 * @param customCode Código personalizado del usuario
 * @returns Código validado o null si no es válido
 */
export function generateCustomQRCode(customCode: string): string | null {
  if (!isValidQRCode(customCode)) {
    return null
  }
  return customCode.toLowerCase()
}
