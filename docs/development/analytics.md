# Google Analytics - ulink.id

## 📊 Configuración de Analytics

### Módulo Instalado
- **Módulo**: `nuxt-gtag@4.0.0`
- **Google Analytics ID**: `G-10QK72FFEP`
- **Configuración**: En `nuxt.config.ts`
- **Consentimiento de Cookies**: Integrado con `vanilla-cookieconsent`

### Configuración en nuxt.config.ts
```typescript
gtag: {
  id: 'G-10QK72FFEP',
  initMode: 'manual', // Modo manual para respetar consentimiento de cookies
  config: {
    page_title: 'ulink.id - Códigos QR Dinámicos',
    page_location: 'https://ulink.id'
  },
  initCommands: [
    // Configurar consent mode por defecto
    ['consent', 'default', {
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      ad_storage: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'denied',
      wait_for_update: 500,
    }]
  ]
}
```

## 🎯 Composable de Analytics

### Archivo: `app/composables/useAnalytics.ts`
**Funcionalidad**: Tracking seguro que respeta el consentimiento de cookies

#### Métodos Disponibles
- `trackEvent()` - Evento genérico
- `trackConversion()` - Eventos de conversión
- `trackEngagement()` - Eventos de engagement
- `trackError()` - Eventos de error
- `trackAuth()` - Eventos de autenticación
- `hasAnalyticsConsent()` - Verificar consentimiento

#### Uso Básico
```typescript
// En cualquier componente Vue
const { trackEngagement, trackConversion, trackAuth } = useAnalytics()

// Enviar evento de engagement (solo si hay consentimiento)
trackEngagement('event_name', {
  event_label: 'label',
  value: 1
})

// Enviar evento de conversión
trackConversion('conversion_event', {
  event_label: 'label',
  value: 1
})

// Enviar evento de autenticación
trackAuth('auth_event', {
  event_label: 'label',
  value: 1
})
```

## 📈 Eventos Trackeados

### 1. Generación de QR
- **Evento**: `qr_generation_started`
- **Categoría**: `engagement`
- **Etiqueta**: `homepage_form`
- **Ubicación**: Página principal (`index.vue`)
- **Descripción**: Se dispara cuando el usuario inicia la generación de un QR desde el formulario principal

### 2. QR Generado Exitosamente
- **Evento**: `qr_generated`
- **Categoría**: `engagement`
- **Etiqueta**: `new_qr` o `existing_qr`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando un QR se genera exitosamente

### 3. Descarga de QR
- **Evento**: `qr_download`
- **Categoría**: `engagement`
- **Etiqueta**: `png` o `svg`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando el usuario descarga un QR

### 4. Copia al Portapapeles
- **Evento**: `qr_copy`
- **Categoría**: `engagement`
- **Etiqueta**: `clipboard`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando el usuario copia el enlace corto

### 5. Compartir QR
- **Evento**: `qr_share`
- **Categoría**: `engagement`
- **Etiqueta**: `share`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando el usuario comparte un QR

### 6. Upsell - Registro
- **Evento**: `upsell_register_click`
- **Categoría**: `conversion`
- **Etiqueta**: `upsell_card`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando el usuario hace clic en "Registrarse" desde la tarjeta de upsell

### 7. Upsell - Continuar Sin Registro
- **Evento**: `upsell_continue_click`
- **Categoría**: `engagement`
- **Etiqueta**: `upsell_card`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando el usuario decide continuar sin registrarse

### 8. Transferencia de QR Exitosa
- **Evento**: `qr_transfer_success`
- **Categoría**: `conversion`
- **Etiqueta**: `upsell_card`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando un QR se transfiere exitosamente a un usuario registrado

### 9. Error en Transferencia de QR
- **Evento**: `qr_transfer_error`
- **Categoría**: `error`
- **Etiqueta**: `upsell_card`
- **Ubicación**: Página de generación (`qr-generator.vue`)
- **Descripción**: Se dispara cuando hay un error al transferir un QR

### 10. Login Exitoso
- **Evento**: `login_success`
- **Categoría**: `authentication`
- **Etiqueta**: `email_password` o `google_oauth`
- **Ubicación**: Página de login (`auth/login.vue`)
- **Descripción**: Se dispara cuando el usuario inicia sesión exitosamente

### 11. Registro Exitoso
- **Evento**: `register_success`
- **Categoría**: `authentication`
- **Etiqueta**: `email_password` o `google_oauth`
- **Ubicación**: Página de registro (`auth/register.vue`)
- **Descripción**: Se dispara cuando el usuario se registra exitosamente

## 📊 Métricas Importantes

### Conversión
- **Tasa de generación**: QRs generados / visitas a la página principal
- **Tasa de descarga**: QRs descargados / QRs generados
- **Tasa de registro**: Registros / visitas a upsell
- **Tasa de transferencia**: QRs transferidos / QRs generados

### Engagement
- **Tiempo en página**: Tiempo promedio en cada página
- **Acciones por sesión**: Número de acciones por usuario
- **Retención**: Usuarios que regresan después del primer uso

### Errores
- **Errores de transferencia**: QRs que fallan al transferir
- **Errores de autenticación**: Logins/registros fallidos

## ⚙️ Configuración de Google Analytics

### Enhanced Measurement
Asegúrate de que esté habilitado en Google Analytics:
1. Ve a GA4 → Admin → Data Streams
2. Selecciona tu stream web
3. Habilita "Enhanced measurement"
4. Asegúrate de que "Page changes based on browser history events" esté activado

### Eventos Personalizados
Los eventos están configurados para aparecer en:
- **Reports** → **Engagement** → **Events**
- **Reports** → **Engagement** → **Conversions**

### Configuración de Conversiones
Recomendamos marcar como conversiones:
- `qr_generated`
- `register_success`
- `qr_transfer_success`

## 🔍 Verificación

### Herramientas de Debug
1. **Google Analytics Debugger** (extensión de Chrome)
2. **Google Tag Assistant** (extensión de Chrome)
3. **Real-time reports** en Google Analytics

### Comandos de Verificación
```javascript
// En la consola del navegador
gtag('event', 'test_event', {
  event_category: 'test',
  event_label: 'debug',
  value: 1
})
```

## 🚀 Próximos Pasos

### Optimizaciones Sugeridas
1. **A/B Testing**: Probar diferentes mensajes de upsell
2. **Funnel Analysis**: Analizar el flujo completo del usuario
3. **Cohort Analysis**: Seguir el comportamiento de usuarios por cohortes
4. **Custom Dimensions**: Agregar dimensiones personalizadas para mejor segmentación

### Eventos Adicionales a Considerar
- `page_view` (automático con Enhanced Measurement)
- `scroll` (para engagement)
- `click` (en elementos específicos)
- `form_submit` (para formularios)
- `file_download` (para descargas)

## 📱 Páginas con Tracking

1. **Página Principal** (`/`) - Generación de QR
2. **Generador QR** (`/qr-generator`) - Acciones de QR
3. **Login** (`/auth/login`) - Autenticación
4. **Registro** (`/auth/register`) - Registro de usuarios

---

*Google Analytics - ulink.id*
*ID: G-10QK72FFEP*
*Módulo: nuxt-gtag@4.0.0*
*Última actualización: 2025-01-12*
