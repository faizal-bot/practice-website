import { FEE_PAISE, razorpayKeys } from '../../../../lib/razorpay.js'
import { logFailure, readJson, reply } from '../../../../lib/server.js'

export const runtime = 'nodejs'

export async function POST(request) {
  const { input, error: rejected } = await readJson(request)
  if (rejected) return rejected

  const keys = razorpayKeys()
  if (!keys) return reply(503, { ok: false, reason: 'not-configured' })

  const submissionId = String(input?.submissionId ?? '').slice(0, 40)
  try {
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Basic ${Buffer.from(`${keys.id}:${keys.secret}`).toString('base64')}` },
      body: JSON.stringify({ amount: FEE_PAISE, currency: 'INR', notes: { submissionId } }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok) throw new Error(`Razorpay answered ${response.status}`)
    const order = await response.json()
    return reply(200, { ok: true, keyId: keys.id, orderId: order.id, amount: order.amount, currency: order.currency })
  } catch (error) {
    logFailure('Payment order', error)
    return reply(502, { ok: false })
  }
}
