// Server only. The fee is fixed here so a browser cannot change it.
export const FEE_PAISE = 99_900

export function razorpayKeys() {
  const id = process.env.RAZORPAY_KEY_ID?.trim()
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim()
  return id && secret ? { id, secret } : null
}
