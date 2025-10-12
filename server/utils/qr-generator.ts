import { nanoid } from 'nanoid'
import { isValidQRCode } from './qr-validation'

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
