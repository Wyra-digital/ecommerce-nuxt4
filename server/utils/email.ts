import nodemailer from 'nodemailer'

// Configuración del transporter de correo
const createTransporter = () => {
  // Configuración SMTP por defecto
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  })
}

// Plantillas de correo siguiendo el estilo de example.com
export const emailTemplates = {
  welcome: (name: string, verificationCode?: string) => ({
    subject: '¡Bienvenido a example.com! 🎉',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Bienvenido a example.com</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: oklch(0 0 0);
            background-color: oklch(0.9900 0 0);
          }
          .container { 
            max-width: 600px; 
            margin: 0 auto; 
            padding: 20px; 
            background-color: oklch(0.9900 0 0);
          }
          .header { 
            background: linear-gradient(135deg, oklch(0 0 0) 0%, oklch(0.4400 0 0) 100%); 
            color: oklch(1 0 0); 
            padding: 40px 30px; 
            text-align: center; 
            border-radius: 0.5rem 0.5rem 0 0;
          }
          .header h1 { font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; }
          .header p { font-size: 1.125rem; opacity: 0.9; }
          .content { 
            background: oklch(1 0 0); 
            padding: 40px 30px; 
            border-radius: 0 0 0.5rem 0.5rem;
            border: 1px solid oklch(0.9200 0 0);
            border-top: none;
          }
          .content h2 { font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem; color: oklch(0 0 0); }
          .content p { margin-bottom: 1rem; color: oklch(0.4400 0 0); }
          .content ul { margin: 1rem 0; padding-left: 1.5rem; }
          .content li { margin-bottom: 0.5rem; color: oklch(0.4400 0 0); }
          .button { 
            display: inline-block; 
            background: oklch(0 0 0); 
            color: oklch(1 0 0); 
            padding: 12px 24px; 
            text-decoration: none; 
            border-radius: 0.375rem; 
            margin: 20px 0;
            font-weight: 500;
            transition: all 0.2s;
          }
          .button:hover { background: oklch(0.4400 0 0); }
          .code { 
            background: oklch(0.9700 0 0); 
            padding: 8px 12px; 
            border-radius: 0.25rem; 
            font-family: 'Geist Mono', monospace;
            font-size: 0.875rem;
            border: 1px solid oklch(0.9200 0 0);
          }
          .footer { 
            text-align: center; 
            margin-top: 40px; 
            color: oklch(0.4400 0 0); 
            font-size: 0.875rem; 
            padding: 20px;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            padding: 8px 16px;
            background: oklch(0 0 0 / 0.1);
            color: oklch(0 0 0);
            border-radius: 9999px;
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="badge">✅ Generador de Códigos QR Gratuito</div>
            <h1>¡Bienvenido a example.com! 🎉</h1>
            <p>Tu plataforma para crear códigos QR dinámicos</p>
          </div>
          <div class="content">
            <h2>Hola ${name},</h2>
            <p>¡Gracias por registrarte en example.com! Estamos emocionados de tenerte en nuestra comunidad.</p>
            <p>Con example.com puedes:</p>
            <ul>
              <li>✅ Crear códigos QR dinámicos al instante</li>
              <li>✅ Gestionar todos tus códigos desde tu dashboard</li>
              <li>✅ Ver estadísticas de visitas en tiempo real</li>
              <li>✅ Editar y actualizar tus códigos cuando quieras</li>
            </ul>
            ${verificationCode ? `
            <p><strong>Código de verificación:</strong> <span class="code">${verificationCode}</span></p>
            ` : ''}
            <div style="text-align: center;">
              <a href="https://example.com/user" class="button">Ir a mi Dashboard</a>
            </div>
            <p>Si tienes alguna pregunta, no dudes en contactarnos.</p>
            <p>¡Que disfrutes creando códigos QR!</p>
            <p><strong>El equipo de example.com</strong></p>
          </div>
          <div class="footer">
            <p>Este correo fue enviado desde no-reply@example.com</p>
            <p>© 2025 example.com - Todos los derechos reservados</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  passwordReset: (name: string, resetLink: string) => ({
    subject: 'Restablece tu contraseña - example.com',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Restablece tu contraseña</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: oklch(0 0 0);
            background-color: oklch(0.9900 0 0);
          }
          .container { 
            max-width: 600px; 
            margin: 0 auto; 
            padding: 20px; 
            background-color: oklch(0.9900 0 0);
          }
          .header { 
            background: linear-gradient(135deg, oklch(0 0 0) 0%, oklch(0.4400 0 0) 100%); 
            color: oklch(1 0 0); 
            padding: 40px 30px; 
            text-align: center; 
            border-radius: 0.5rem 0.5rem 0 0;
          }
          .header h1 { font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; }
          .header p { font-size: 1.125rem; opacity: 0.9; }
          .content { 
            background: oklch(1 0 0); 
            padding: 40px 30px; 
            border-radius: 0 0 0.5rem 0.5rem;
            border: 1px solid oklch(0.9200 0 0);
            border-top: none;
          }
          .content h2 { font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem; color: oklch(0 0 0); }
          .content p { margin-bottom: 1rem; color: oklch(0.4400 0 0); }
          .content ul { margin: 1rem 0; padding-left: 1.5rem; }
          .content li { margin-bottom: 0.5rem; color: oklch(0.4400 0 0); }
          .button { 
            display: inline-block; 
            background: oklch(0 0 0); 
            color: oklch(1 0 0); 
            padding: 12px 24px; 
            text-decoration: none; 
            border-radius: 0.375rem; 
            margin: 20px 0;
            font-weight: 500;
            transition: all 0.2s;
          }
          .button:hover { background: oklch(0.4400 0 0); }
          .warning { 
            background: oklch(0.6300 0.1900 23.0300 / 0.1); 
            border: 1px solid oklch(0.6300 0.1900 23.0300 / 0.2); 
            padding: 20px; 
            border-radius: 0.5rem; 
            margin: 20px 0;
          }
          .warning p { color: oklch(0.6300 0.1900 23.0300); font-weight: 600; }
          .warning ul { color: oklch(0.6300 0.1900 23.0300); }
          .link-box { 
            word-break: break-all; 
            background: oklch(0.9700 0 0); 
            padding: 12px; 
            border-radius: 0.375rem; 
            border: 1px solid oklch(0.9200 0 0);
            font-family: 'Geist Mono', monospace;
            font-size: 0.875rem;
          }
          .footer { 
            text-align: center; 
            margin-top: 40px; 
            color: oklch(0.4400 0 0); 
            font-size: 0.875rem; 
            padding: 20px;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            padding: 8px 16px;
            background: oklch(0 0 0 / 0.1);
            color: oklch(0 0 0);
            border-radius: 9999px;
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="badge">🔒 Recuperación de Cuenta</div>
            <h1>Restablece tu contraseña</h1>
            <p>example.com - Recuperación de cuenta</p>
          </div>
          <div class="content">
            <h2>Hola ${name},</h2>
            <p>Recibimos una solicitud para restablecer la contraseña de tu cuenta en example.com.</p>
            <div style="text-align: center;">
              <a href="${resetLink}" class="button">Restablecer Contraseña</a>
            </div>
            <div class="warning">
              <p><strong>⚠️ Importante:</strong></p>
              <ul>
                <li>Este enlace expirará en 1 hora por seguridad</li>
                <li>Si no solicitaste este cambio, ignora este correo</li>
                <li>Tu contraseña actual seguirá funcionando hasta que la cambies</li>
              </ul>
            </div>
            <p>Si el botón no funciona, copia y pega este enlace en tu navegador:</p>
            <div class="link-box">${resetLink}</div>
            <p>Si tienes problemas, contacta con nuestro equipo de soporte.</p>
            <p><strong>El equipo de example.com</strong></p>
          </div>
          <div class="footer">
            <p>Este correo fue enviado desde no-reply@example.com</p>
            <p>© 2025 example.com - Todos los derechos reservados</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  emailVerification: (name: string, verificationCode: string) => ({
    subject: 'Verifica tu email - example.com',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verifica tu email</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: oklch(0 0 0);
            background-color: oklch(0.9900 0 0);
          }
          .container { 
            max-width: 600px; 
            margin: 0 auto; 
            padding: 20px; 
            background-color: oklch(0.9900 0 0);
          }
          .header { 
            background: linear-gradient(135deg, oklch(0 0 0) 0%, oklch(0.4400 0 0) 100%); 
            color: oklch(1 0 0); 
            padding: 40px 30px; 
            text-align: center; 
            border-radius: 0.5rem 0.5rem 0 0;
          }
          .header h1 { font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; }
          .header p { font-size: 1.125rem; opacity: 0.9; }
          .content { 
            background: oklch(1 0 0); 
            padding: 40px 30px; 
            border-radius: 0 0 0.5rem 0.5rem;
            border: 1px solid oklch(0.9200 0 0);
            border-top: none;
          }
          .content h2 { font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem; color: oklch(0 0 0); }
          .content p { margin-bottom: 1rem; color: oklch(0.4400 0 0); }
          .code { 
            background: oklch(0.9700 0 0); 
            padding: 20px; 
            border-radius: 0.5rem; 
            text-align: center; 
            font-size: 1.5rem; 
            font-weight: 700; 
            letter-spacing: 0.25rem; 
            margin: 20px 0;
            border: 1px solid oklch(0.9200 0 0);
            font-family: 'Geist Mono', monospace;
            color: oklch(0 0 0);
          }
          .footer { 
            text-align: center; 
            margin-top: 40px; 
            color: oklch(0.4400 0 0); 
            font-size: 0.875rem; 
            padding: 20px;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            padding: 8px 16px;
            background: oklch(0 0 0 / 0.1);
            color: oklch(0 0 0);
            border-radius: 9999px;
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="badge">📧 Verificación de Email</div>
            <h1>Verifica tu email</h1>
            <p>example.com - Confirmación de cuenta</p>
          </div>
          <div class="content">
            <h2>Hola ${name},</h2>
            <p>Para completar tu registro en example.com, necesitamos verificar tu dirección de email.</p>
            <p>Usa este código de verificación:</p>
            <div class="code">${verificationCode}</div>
            <p>Este código expirará en 10 minutos por seguridad.</p>
            <p>Si no solicitaste esta verificación, ignora este correo.</p>
            <p><strong>El equipo de example.com</strong></p>
          </div>
          <div class="footer">
            <p>Este correo fue enviado desde no-reply@example.com</p>
            <p>© 2025 example.com - Todos los derechos reservados</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  // Plantilla para notificaciones de QR
  qrNotification: (name: string, qrTitle: string, qrCode: string, visits: number) => ({
    subject: `Tu QR "${qrTitle}" tiene ${visits} visitas - example.com`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Notificación de QR</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: oklch(0 0 0);
            background-color: oklch(0.9900 0 0);
          }
          .container { 
            max-width: 600px; 
            margin: 0 auto; 
            padding: 20px; 
            background-color: oklch(0.9900 0 0);
          }
          .header { 
            background: linear-gradient(135deg, oklch(0 0 0) 0%, oklch(0.4400 0 0) 100%); 
            color: oklch(1 0 0); 
            padding: 40px 30px; 
            text-align: center; 
            border-radius: 0.5rem 0.5rem 0 0;
          }
          .header h1 { font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; }
          .header p { font-size: 1.125rem; opacity: 0.9; }
          .content { 
            background: oklch(1 0 0); 
            padding: 40px 30px; 
            border-radius: 0 0 0.5rem 0.5rem;
            border: 1px solid oklch(0.9200 0 0);
            border-top: none;
          }
          .content h2 { font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem; color: oklch(0 0 0); }
          .content p { margin-bottom: 1rem; color: oklch(0.4400 0 0); }
          .stats-box { 
            background: oklch(0.9700 0 0); 
            padding: 20px; 
            border-radius: 0.5rem; 
            margin: 20px 0;
            border: 1px solid oklch(0.9200 0 0);
            text-align: center;
          }
          .stats-number { 
            font-size: 2rem; 
            font-weight: 700; 
            color: oklch(0 0 0);
            margin-bottom: 0.5rem;
          }
          .button { 
            display: inline-block; 
            background: oklch(0 0 0); 
            color: oklch(1 0 0); 
            padding: 12px 24px; 
            text-decoration: none; 
            border-radius: 0.375rem; 
            margin: 20px 0;
            font-weight: 500;
            transition: all 0.2s;
          }
          .button:hover { background: oklch(0.4400 0 0); }
          .footer { 
            text-align: center; 
            margin-top: 40px; 
            color: oklch(0.4400 0 0); 
            font-size: 0.875rem; 
            padding: 20px;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            padding: 8px 16px;
            background: oklch(0 0 0 / 0.1);
            color: oklch(0 0 0);
            border-radius: 9999px;
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="badge">📊 Estadísticas de QR</div>
            <h1>¡Tu QR está siendo usado!</h1>
            <p>example.com - Notificación de actividad</p>
          </div>
          <div class="content">
            <h2>Hola ${name},</h2>
            <p>Tu código QR <strong>"${qrTitle}"</strong> ha recibido nuevas visitas.</p>
            <div class="stats-box">
              <div class="stats-number">${visits}</div>
              <p>visitas totales</p>
            </div>
            <p>¡Sigue así! Tu contenido está llegando a más personas.</p>
            <div style="text-align: center;">
              <a href="https://example.com/user" class="button">Ver Dashboard</a>
            </div>
            <p>Si no quieres recibir estas notificaciones, puedes desactivarlas en tu perfil.</p>
            <p><strong>El equipo de example.com</strong></p>
          </div>
          <div class="footer">
            <p>Este correo fue enviado desde no-reply@example.com</p>
            <p>© 2025 example.com - Todos los derechos reservados</p>
          </div>
        </div>
      </body>
      </html>
    `
  }),

  // Plantilla para confirmación de cambio de contraseña
  passwordChanged: (name: string) => ({
    subject: 'Contraseña actualizada - example.com',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Contraseña actualizada</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            line-height: 1.6; 
            color: oklch(0 0 0);
            background-color: oklch(0.9900 0 0);
          }
          .container { 
            max-width: 600px; 
            margin: 0 auto; 
            padding: 20px; 
            background-color: oklch(0.9900 0 0);
          }
          .header { 
            background: linear-gradient(135deg, oklch(0 0 0) 0%, oklch(0.4400 0 0) 100%); 
            color: oklch(1 0 0); 
            padding: 40px 30px; 
            text-align: center; 
            border-radius: 0.5rem 0.5rem 0 0;
          }
          .header h1 { font-size: 2rem; font-weight: 700; margin-bottom: 0.5rem; }
          .header p { font-size: 1.125rem; opacity: 0.9; }
          .content { 
            background: oklch(1 0 0); 
            padding: 40px 30px; 
            border-radius: 0 0 0.5rem 0.5rem;
            border: 1px solid oklch(0.9200 0 0);
            border-top: none;
          }
          .content h2 { font-size: 1.5rem; font-weight: 600; margin-bottom: 1rem; color: oklch(0 0 0); }
          .content p { margin-bottom: 1rem; color: oklch(0.4400 0 0); }
          .success-box { 
            background: oklch(0.8100 0.1700 75.3500 / 0.1); 
            border: 1px solid oklch(0.8100 0.1700 75.3500 / 0.2); 
            padding: 20px; 
            border-radius: 0.5rem; 
            margin: 20px 0;
          }
          .success-box p { color: oklch(0.8100 0.1700 75.3500); font-weight: 600; }
          .button { 
            display: inline-block; 
            background: oklch(0 0 0); 
            color: oklch(1 0 0); 
            padding: 12px 24px; 
            text-decoration: none; 
            border-radius: 0.375rem; 
            margin: 20px 0;
            font-weight: 500;
            transition: all 0.2s;
          }
          .button:hover { background: oklch(0.4400 0 0); }
          .footer { 
            text-align: center; 
            margin-top: 40px; 
            color: oklch(0.4400 0 0); 
            font-size: 0.875rem; 
            padding: 20px;
          }
          .badge {
            display: inline-flex;
            align-items: center;
            padding: 8px 16px;
            background: oklch(0 0 0 / 0.1);
            color: oklch(0 0 0);
            border-radius: 9999px;
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 1.5rem;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="badge">🔒 Seguridad de Cuenta</div>
            <h1>Contraseña actualizada</h1>
            <p>example.com - Confirmación de seguridad</p>
          </div>
          <div class="content">
            <h2>Hola ${name},</h2>
            <p>Tu contraseña ha sido actualizada exitosamente.</p>
            <div class="success-box">
              <p>✅ Contraseña cambiada correctamente</p>
            </div>
            <p>Si no realizaste este cambio, contacta con nuestro equipo de soporte inmediatamente.</p>
            <div style="text-align: center;">
              <a href="https://example.com/user" class="button">Ir a mi Dashboard</a>
            </div>
            <p>Para mantener tu cuenta segura, te recomendamos:</p>
            <ul>
              <li>Usar una contraseña única y segura</li>
              <li>No compartir tus credenciales</li>
              <li>Revisar regularmente la actividad de tu cuenta</li>
            </ul>
            <p><strong>El equipo de example.com</strong></p>
          </div>
          <div class="footer">
            <p>Este correo fue enviado desde no-reply@example.com</p>
            <p>© 2025 example.com - Todos los derechos reservados</p>
          </div>
        </div>
      </body>
      </html>
    `
  })
}

// Función principal para enviar correos
export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    // Verificar configuración de correo SMTP
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
      throw new Error('Configuración SMTP no encontrada. Verifica SMTP_HOST, SMTP_USER y SMTP_PASSWORD')
    }

    const transporter = createTransporter()
    
    const mailOptions = {
      from: `example.com <no-reply@example.com>`,
      to,
      subject,
      html
    }

    const result = await transporter.sendMail(mailOptions)
    console.log('Email enviado exitosamente:', result.messageId)
    return result
  } catch (error) {
    console.error('Error enviando email:', error)
    throw new Error('Error enviando correo')
  }
}

// Funciones específicas para cada tipo de correo
export const sendWelcomeEmail = async (email: string, name: string, verificationCode?: string) => {
  const template = emailTemplates.welcome(name, verificationCode)
  return sendEmail(email, template.subject, template.html)
}

export const sendPasswordResetEmail = async (email: string, name: string, resetLink: string) => {
  const template = emailTemplates.passwordReset(name, resetLink)
  return sendEmail(email, template.subject, template.html)
}

export const sendEmailVerification = async (email: string, name: string, verificationCode: string) => {
  const template = emailTemplates.emailVerification(name, verificationCode)
  return sendEmail(email, template.subject, template.html)
}

export const sendQRNotification = async (email: string, name: string, qrTitle: string, qrCode: string, visits: number) => {
  const template = emailTemplates.qrNotification(name, qrTitle, qrCode, visits)
  return sendEmail(email, template.subject, template.html)
}

export const sendPasswordChangedEmail = async (email: string, name: string) => {
  const template = emailTemplates.passwordChanged(name)
  return sendEmail(email, template.subject, template.html)
}
