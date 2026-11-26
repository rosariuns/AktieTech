import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'
import { Button } from './Button'

const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY
type Status = 'idle' | 'sending' | 'success' | 'error'

export function Contact() {
  const captcha = useRef<ReCAPTCHA>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [notice, setNotice] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const data = new FormData(form)
    const captchaToken = captcha.current?.getValue()
    if (siteKey && !captchaToken) {
      setStatus('error')
      setNotice('Confirme o reCAPTCHA antes de enviar.')
      return
    }

    setStatus('sending')
    setNotice('Enviando sua mensagem…')

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.get('email'),
          message: data.get('message'),
          website: data.get('website'),
          captchaToken,
        }),
      })

      if (!response.ok) {
        const result = await response.json().catch(() => null) as { error?: string } | null
        throw new Error(result?.error ?? 'Não foi possível enviar. Tente novamente.')
      }

      form.reset()
      setStatus('success')
      setNotice('Mensagem enviada com sucesso!')
    } catch (error) {
      setStatus('error')
      setNotice(error instanceof Error && error.message !== 'Failed to fetch'
        ? error.message : 'Não foi possível enviar. Verifique a conexão e tente novamente.')
    } finally {
      captcha.current?.reset()
    }
  }

  return (
    <section id="contato" className="contact section" aria-labelledby="contact-title">
      <div className="container">
        <header className="section-heading">
          <span className="eyebrow">Envie sua dúvida</span>
          <h2 id="contact-title">Entre em contato</h2>
          <p>Precisa de um orçamento ou tem dúvidas sobre nossos produtos? Mande uma mensagem para a nossa equipe.</p>
        </header>
        <form className="contact-form" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
          <label className="sr-only" htmlFor="contact-email">Seu e-mail</label>
          <input id="contact-email" name="email" type="email" autoComplete="email"
            placeholder="Seu melhor e-mail" required maxLength={254} />
          <label className="sr-only" htmlFor="contact-message">Motivo do contato</label>
          <textarea id="contact-message" name="message" rows={2} placeholder="Motivo do contato. Ex.: Quero solicitar um orçamento."
            required maxLength={3000} />
          <div hidden>
            <label htmlFor="contact-website">Site</label>
            <input id="contact-website" name="website" type="text" autoComplete="off" tabIndex={-1} />
          </div>
          {siteKey && <ReCAPTCHA ref={captcha} sitekey={siteKey} hl="pt-BR" size="compact" />}
          <Button type="submit" disabled={status === 'sending'}>Enviar</Button>
          <p className={`form-status form-status--${status}`} role="status">{notice}</p>
        </form>
      </div>
    </section>
  )
}
