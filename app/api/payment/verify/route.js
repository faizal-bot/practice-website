import { createHmac, timingSafeEqual } from 'node:crypto'
import { FEE_PAISE, razorpayKeys } from '../../../../lib/razorpay.js'
import { deliver, logFailure, readJson, reply } from '../../../../lib/server.js'

export const runtime = 'nodejs'

export async function POST(request) {
  const { input, error: rejected } = await readJson(request)
  if (rejected) return rejected

  const keys = razorpayKeys()
  if (!keys) return reply(503, { ok: false })

  const orderId = String(input?.razorpay_order_id ?? '')
  const paymentId = String(input?.razorpay_payment_id ?? '')
  const expected = Buffer.from(createHmac('sha256', keys.secret).update(`${orderId}|${paymentId}`).digest('hex'))
  const received = Buffer.from(String(input?.razorpay_signature ?? ''))
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) return reply(400, { ok: false })

  // The money has been taken at this point, so a webhook problem must not show the visitor a failure.
  try {
    await deliver({ source: 'website-launch-verdict-payment', submissionId: String(input?.submissionId ?? '').slice(0, 40), orderId, paymentId, amount: FEE_PAISE / 100, currency: 'INR', paidAt: new Date().toISOString() })
  } catch (error) {
    logFailure(`Payment notification for ${paymentId}`, error)
  }
  return reply(200, { ok: true })
}
