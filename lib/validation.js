import { PRODUCT_OPTIONS, TIMING_OPTIONS } from '../src/data/content.js'

export const LIMITS = { name: 100, whatsapp: 25 }

/** Used by the booking form in the browser and again by the API route. */
export function validate({ name, whatsapp, product, timing }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Enter your name.'
  else if (name.length > LIMITS.name) errors.name = `Keep this under ${LIMITS.name} characters.`
  const number = whatsapp.trim()
  const digits = number.replace(/\D/g, '')
  if (!/^\+?[\d\s()-]+$/.test(number) || digits.length < 10 || digits.length > 15 || number.length > LIMITS.whatsapp)
    errors.whatsapp = 'Enter a WhatsApp number with 10 to 15 digits.'
  if (!PRODUCT_OPTIONS.includes(product)) errors.product = 'Choose one answer.'
  if (!TIMING_OPTIONS.includes(timing)) errors.timing = 'Choose one answer.'
  return errors
}
