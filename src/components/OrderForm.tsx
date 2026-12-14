import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'

import { categories } from '../data/categories'
import { alsoOffer } from '../data/content'
import { orderSizes } from '../data/sizes'
import { site } from '../data/site'
import Button from './Button'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

export default function OrderForm() {
  const [params] = useSearchParams()
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const done = useRef<HTMLDivElement>(null)
  const defaultItem = categories.find((c) => c.slug === params.get('item'))?.orderItem ?? ''

  useEffect(() => {
    if (status === 'success') done.current?.focus()
  }, [status])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('company')) return // honeypot: bots fill this, people never see it

    setStatus('submitting')
    setError('')
    try {
      if (!ENDPOINT) {
        if (import.meta.env.DEV) {
          await new Promise((r) => setTimeout(r, 900)) // dev only: pretend it was sent
        } else {
          throw new Error('not-configured')
        }
      } else {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!res.ok) throw new Error(String(res.status))
      }
      form.reset()
      setStatus('success')
    } catch {
      setError('We could not send your inquiry. Please try again, or message us on Messenger instead.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="form-done" ref={done} tabIndex={-1} role="status">
        <p className="eyebrow">Inquiry sent</p>
        <h3>Thank you — we have it.</h3>
        <p>We will reply with next steps and a mock-up for your approval.</p>
        <Button variant="ghost" arrow={false} onClick={() => setStatus('idle')}>
          Send another
        </Button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <label>
          <span>Your name</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Team name</span>
          <input name="team" />
        </label>
      </div>

      <div className="form__row">
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>

      <div className="form__row">
        <label>
          <span>Item</span>
          <select name="item" defaultValue={defaultItem} required>
            <option value="" disabled>
              Choose a piece
            </option>
            {alsoOffer.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </label>
        <label>
          <span>Total quantity</span>
          <input name="quantity" type="number" min={1} inputMode="numeric" required />
        </label>
      </div>

      <fieldset className="form__sizes">
        <legend>Size breakdown (optional)</legend>
        <div>
          {orderSizes.map((s) => (
            <label key={s}>
              <span>{s}</span>
              <input name={`size-${s}`} type="number" min={0} inputMode="numeric" placeholder="0" />
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        <span>Design notes</span>
        <textarea name="notes" rows={5} placeholder="Colours, names and numbers, logos, deadline…" />
      </label>

      {/* honeypot */}
      <label className="form__trap" aria-hidden="true">
        <span>Company</span>
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <div className="form__foot">
        <Button type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : 'Send inquiry'}
        </Button>
        <a className="form__alt" href={site.messenger} target="_blank" rel="noopener noreferrer">
          or message us on Messenger
        </a>
      </div>

      <p className="form__error" role="alert">
        {status === 'error' ? error : ''}
      </p>
    </form>
  )
}
