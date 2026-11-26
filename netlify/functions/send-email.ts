import type { Handler } from '@netlify/functions'
import nodemailer from 'nodemailer'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const maxBodyLength = 24_000

function json(statusCode: number, data: Record<string, string>) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    body: JSON.stringify(data),
  }
}

const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    const response = json(405, { error: 'Método não permitido.' })
    return { ...response, headers: { ...response.headers, Allow: 'POST' } }
  }

  if (!event.body || event.body.length > maxBodyLength || event.isBase64Encoded) {
    return json(400, { error: 'Dados inválidos.' })
  }

  let input: unknown
  try {
    input = JSON.parse(event.body)
  } catch {
    return json(400, { error: 'Dados inválidos.' })
  }

  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return json(400, { error: 'Dados inválidos.' })
  }

  const { email, message, website, captchaToken } = input as Record<string, unknown>
  const sender = typeof email === 'string' ? email.trim() : ''
  const text = typeof message === 'string' ? message.trim() : ''
  if (sender.length > 254 || !emailPattern.test(sender) || !text || text.length > 3000 || website) {
    return json(400, { error: 'Informe um e-mail válido e uma mensagem de até 3.000 caracteres.' })
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_EMAIL, RECAPTCHA_SECRET_KEY } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_EMAIL || !emailPattern.test(CONTACT_EMAIL)) {
    return json(503, { error: 'O envio está temporariamente indisponível.' })
  }

  try {
    if (RECAPTCHA_SECRET_KEY) {
      if (typeof captchaToken !== 'string' || !captchaToken) {
        return json(400, { error: 'Confirme o reCAPTCHA antes de enviar.' })
      }

      const verification = await fetch('https://www.google.com/recaptcha/api/siteverify', {
        method: 'POST',
        body: new URLSearchParams({ secret: RECAPTCHA_SECRET_KEY, response: captchaToken }),
        signal: AbortSignal.timeout(5000),
      })
      const result = await verification.json() as { success?: boolean }
      if (!verification.ok || !result.success) {
        return json(400, { error: 'O reCAPTCHA expirou ou é inválido. Confirme novamente.' })
      }
    }

    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: SMTP_SECURE === 'true',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 7000,
      greetingTimeout: 7000,
      socketTimeout: 10000,
    })

    const result = await transport.sendMail({
      from: { name: 'Contato AktieTech', address: SMTP_USER },
      replyTo: { name: '', address: sender },
      to: { name: '', address: CONTACT_EMAIL },
      subject: 'Nova mensagem de contato | AktieTech',
      text: `E-mail de contato: ${sender}\n\n${text}`,
    })

    if (!result.accepted.length) {
      return json(502, { error: 'Não foi possível enviar. Tente novamente.' })
    }

    return json(200, { message: 'E-mail enviado com sucesso.' })
  } catch (error) {
    console.error('Falha no envio do formulário', error instanceof Error ? error.name : 'Erro desconhecido')
    return json(502, { error: 'Não foi possível enviar. Tente novamente.' })
  }
}

export { handler }
