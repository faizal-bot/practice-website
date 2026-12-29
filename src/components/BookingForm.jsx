import { useRef, useState } from 'react'
import { LIMITS, validate } from '../../lib/validation.js'
import { PRODUCT_OPTIONS, TIMING_OPTIONS } from '../data/content.js'
import { DARK_BUTTON } from './ui.jsx'

const EMPTY = { name: '', whatsapp: '', product: '', timing: '' }
const FAILURE = 'Sorry, something went wrong while submitting your information. Please try again.'
const ERROR = 'mt-1.5 text-[13px] font-semibold text-[var(--dcl-error)]'

export default function BookingForm({ onDone }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | error
  const sending = useRef(false) // blocks a second submit before React re-renders

  const change = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const showErrors = (found) => {
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) document.querySelector(`[name="${first}"]`)?.focus()
    return Boolean(first)
  }

  const submit = async (event) => {
    event.preventDefault()
    if (sending.current || showErrors(validate(values))) return

    sending.current = true
    setState('sending')
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15_000),
      })
      const result = await response.json()
      if (response.ok && result.ok) return onDone({ ...values, submissionId: result.submissionId })
      if (result.errors) {
        setState('idle')
        return showErrors(result.errors)
      }
      setState('error')
    } catch {
      setState('error')
    } finally {
      sending.current = false
    }
  }

  const input = (name, label, props) => (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-[13px] font-bold">{label}</label>
      <input id={name} name={name} className="field" value={values[name]} maxLength={LIMITS[name]} onChange={(event) => change(name, event.target.value)} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} {...props} />
      {errors[name] && <p id={`${name}-error`} className={ERROR}>{errors[name]}</p>}
    </div>
  )

  const choice = (name, question, options) => (
    <fieldset aria-describedby={errors[name] ? `${name}-error` : undefined}>
      <legend className="mb-2 text-[13px] font-bold">{question}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option} className="flex min-h-[44px] cursor-pointer items-center rounded-full border-2 border-[var(--dcl-ink)] px-4 text-[14px] font-medium has-checked:bg-[var(--dcl-green)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2">
            <input type="radio" name={name} value={option} checked={values[name] === option} onChange={() => change(name, option)} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
      {errors[name] && <p id={`${name}-error`} className={ERROR}>{errors[name]}</p>}
    </fieldset>
  )

  return (
    <form noValidate onSubmit={submit} aria-busy={state === 'sending'}>
      <fieldset disabled={state === 'sending'} className="grid gap-5">
        {input('name', 'Your name', { placeholder: 'Full name', autoComplete: 'name' })}
        {input('whatsapp', 'WhatsApp number', { type: 'tel', placeholder: '+91', autoComplete: 'tel' })}
        {choice('product', 'Do you have a product or manufacturer?', PRODUCT_OPTIONS)}
        {choice('timing', 'When do you want to launch?', TIMING_OPTIONS)}
      </fieldset>
      {state === 'error' && <p role="alert" className="mt-4 rounded-[6px] border-2 border-[var(--dcl-error)] p-4 text-[15px] font-semibold">{FAILURE}</p>}
      <button type="submit" disabled={state === 'sending'} className={`mt-6 ${DARK_BUTTON} disabled:opacity-50`}>{state === 'sending' ? 'Sending…' : 'Pick a time →'}</button>
    </form>
  )
}
