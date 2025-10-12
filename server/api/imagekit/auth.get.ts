import { defineEventHandler } from 'h3'
import ImageKit from 'imagekit'

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()

  const imagekit = new ImageKit({
    publicKey: config.imagekitPublicKey,
    privateKey: config.imagekitPrivateKey,
    urlEndpoint: config.imagekitUrlEndpoint
  })

  // Generar parámetros de autenticación para el cliente
  const authenticationParameters = imagekit.getAuthenticationParameters()

  return authenticationParameters
})

