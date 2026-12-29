import { useEffect, useRef, useState } from 'react'
import { WHATSAPP } from '../data/content.js'
import BookingForm from './BookingForm.jsx'
import Payment from './Payment.jsx'
import { DARK_BUTTON, OUTLINE_BUTTON } from './ui.jsx'

const CALENDAR = process.env.NEXT_PUBLIC_CAL_URL || 'https://cal.com/brandkicks/brand-launch-call'
const TITLES = ['Where should we reach you?', 'Pick your slot', 'Pay ₹999 to confirm your slot']

export default function BookingDialog({ onClose }) {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const [lead, setLead] = useState(null) // { name, whatsapp, submissionId }
  const [paid, setPaid] = useState(false)
  const paying = useRef(false)
  useEffect(() => ref.current.showModal(), [])

  // Razorpay draws its window on the page, so the pop-up closes while it is open and returns afterwards.
  const checkout = (open) => {
    paying.current = open
    if (open) ref.current.close()
    else if (!ref.current.open) ref.current.showModal()
  }

  const calendar = lead && `${CALENDAR}?${new URLSearchParams({ embed: 'true', name: lead.name })}`

  return (
    <dialog ref={ref} onClose={() => { if (!paying.current && !ref.current.open) onClose() }} aria-labelledby="booking-title" className="booking m-auto max-h-[92dvh] w-[min(640px,calc(100%-24px))] overflow-y-auto rounded-[10px] border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] p-5 sm:p-8">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          {!paid && <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#6B6B6B]">Step {step + 1} of 3</p>}
          <h2 id="booking-title" className="mt-1 text-[26px] leading-tight font-semibold tracking-[-0.03em]">{paid ? 'Your slot is confirmed' : TITLES[step]}</h2>
        </div>
        <button type="button" onClick={() => ref.current.close()} aria-label="Close" className="h-11 w-11 shrink-0 rounded-full border-2 border-[var(--dcl-ink)] text-xl">×</button>
      </div>

      {step === 0 && <BookingForm onDone={(details) => { setLead(details); setStep(1) }} />}

      {step === 1 && (
        <div className="fade-up">
          <iframe src={calendar} title="Choose a time on our calendar" className="h-[55dvh] min-h-[360px] w-full rounded-[6px] border-2 border-[var(--dcl-ink)]" />
          <p className="mt-3 text-[13px]">Calendar not loading? <a href={calendar.replace('embed=true&', '')} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open it in a new tab</a>.</p>
          <button type="button" onClick={() => setStep(2)} className={`mt-5 ${DARK_BUTTON}`}>I have picked my time →</button>
        </div>
      )}

      {step === 2 && !paid && <Payment lead={lead} onPaid={() => setPaid(true)} onBack={() => setStep(1)} onCheckout={checkout} />}

      {paid && (
        <div role="status" className="fade-up">
          <p className="text-[16px] leading-relaxed">We have received your payment. Bring one main question and two more. You get the written verdict within 48 hours of the call.</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`mt-5 ${OUTLINE_BUTTON}`}>Message us on WhatsApp</a>
        </div>
      )}
    </dialog>
  )
}
