'use client'

import { createContext, useContext, useState } from 'react'
import { VERDICT } from '../data/content.js'
import BookingDialog from './BookingDialog.jsx'
import Floating from './Floating.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import { DARK_BUTTON } from './ui.jsx'

const Booking = createContext(() => {})

// The header, footer and booking pop-up shared by every page.
export default function Shell({ children }) {
  const [open, setOpen] = useState(false)
  const book = () => setOpen(true)

  return (
    <Booking.Provider value={book}>
      <span id="top" />
      <Header onBook={book} />
      <main>{children}</main>
      <Footer />
      <Floating onBook={book} />
      {open && <BookingDialog onClose={() => setOpen(false)} />}
    </Booking.Provider>
  )
}

/** Opens the booking pop-up. `data-cta` hides the floating button while this one is on screen. */
export function BookButton({ className = DARK_BUTTON, children = 'Book a call →' }) {
  const book = useContext(Booking)
  return <button type="button" data-cta onClick={book} className={className}>{children}</button>
}

/** A booking button with the Launch Verdict line under it. */
export function BookWithVerdict({ buttonClass, label }) {
  return (
    <div className="max-w-[560px]">
      <BookButton className={buttonClass}>{label}</BookButton>
      <p className="mt-3 text-[13px] leading-relaxed">
        <strong>{VERDICT.name}</strong> {VERDICT.who} {VERDICT.gets}
      </p>
    </div>
  )
}
