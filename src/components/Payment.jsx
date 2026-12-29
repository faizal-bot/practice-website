import { useState } from 'react'
import { WHATSAPP } from '../data/content.js'
import { DARK_BUTTON, OUTLINE_BUTTON } from './ui.jsx'

const CHECKOUT = 'https://checkout.razorpay.com/v1/checkout.js'
const MESSAGES = {
  unavailable: 'Online payment is not available right now. Message us on WhatsApp and we will confirm your slot.',
  failed: 'The payment did not go through. Please try again.',
  unverified: 'We could not confirm your payment. If money left your account, message us on WhatsApp before paying again.',
}

function loadCheckout() {
  if (window.Razorpay) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = CHECKOUT
    script.onload = resolve
    script.onerror = () => { script.remove(); reject(new Error('Checkout did not load')) }
    document.body.appendChild(script)
  })
}

const post = async (url, body) => {
  const response = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(15_000) })
  return { status: response.status, ...(await response.json()) }
}

export default function Payment({ lead, onPaid, onBack, onCheckout }) {
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(null)

  const pay = async () => {
    setBusy(true)
    setProblem(null)
    try {
      const order = await post('/api/payment/order', { submissionId: lead.submissionId })
      if (!order.ok) return setProblem(order.status === 503 ? 'unavailable' : 'failed')
      await loadCheckout()

      const checkout = new window.Razorpay({
        key: order.keyId,
        order_id: order.orderId,
        amount: order.amount,
        currency: order.currency,
        name: 'Brand Kicks',
        description: 'Launch Verdict Call',
        prefill: { name: lead.name, contact: lead.whatsapp },
        handler: async (result) => {
          onCheckout(false)
          try {
            const check = await post('/api/payment/verify', { ...result, submissionId: lead.submissionId })
            if (check.ok) return onPaid()
          } catch {}
          setProblem('unverified')
        },
        modal: { ondismiss: () => onCheckout(false) },
      })
      checkout.on('payment.failed', () => setProblem('failed'))
      onCheckout(true)
      checkout.open()
    } catch {
      setProblem('failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="fade-up">
      <p className="text-[16px] leading-relaxed">60 minutes with Faizal or a senior Brand Kicks strategist, and a written verdict within 48 hours. The ₹999 is not adjusted against any later fee.</p>
      {problem && <p role="alert" className="mt-4 rounded-[6px] border-2 border-[var(--dcl-error)] p-4 text-[15px] font-semibold">{MESSAGES[problem]}</p>}
      <div className="mt-6 flex flex-wrap gap-3">
        {problem !== 'unverified' && <button type="button" onClick={pay} disabled={busy} className={`${DARK_BUTTON} disabled:opacity-50`}>{busy ? 'Opening payment…' : 'Pay ₹999 →'}</button>}
        {(problem === 'unavailable' || problem === 'unverified') && <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={OUTLINE_BUTTON}>Message us on WhatsApp</a>}
        <button type="button" onClick={onBack} className="min-h-[48px] px-3 text-[14px] font-medium underline">Back to calendar</button>
      </div>
    </div>
  )
}
