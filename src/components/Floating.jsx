import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { WHATSAPP } from '../data/content.js'

// The floating button hides while any other "Book a call" button (marked data-cta) is on screen.
export default function Floating({ onBook }) {
  const [hidden, setHidden] = useState(true)
  const [onGreen, setOnGreen] = useState(false)
  const button = useRef(null)
  const pathname = usePathname()

  // Turn dark while the button sits over something green.
  useEffect(() => {
    const check = () => {
      const box = button.current.getBoundingClientRect()
      const y = box.top + box.height / 2
      setOnGreen([box.left + 6, box.left + box.width / 2, box.right - 6].some((x) =>
        document.elementsFromPoint(x, y).some((element) => !button.current.contains(element) && element.closest('[data-green], article, figure')?.matches('[data-green], [style*="--dcl-green"]')),
      ))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [pathname])

  useEffect(() => {
    const visible = new Set()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target)
      setHidden(visible.size > 0)
    })
    const buttons = document.querySelectorAll('[data-cta]')
    buttons.forEach((element) => observer.observe(element))
    if (!buttons.length) setHidden(false)
    return () => observer.disconnect()
  }, [pathname])

  return (
    <>
      <div className={`pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[22px] transition-[transform,visibility] duration-200 lg:pb-[38px] ${hidden ? 'invisible translate-y-[120%]' : ''}`}>
        <button ref={button} type="button" onClick={onBook} className={`skc-cta pointer-events-auto relative flex min-h-[56px] w-full items-center justify-center gap-2 overflow-hidden rounded-full border-2 px-8 text-[15px] font-semibold transition-colors lg:w-[420px] lg:text-[16px] ${onGreen ? 'border-[var(--dcl-white)] bg-[var(--dcl-ink)] text-[var(--dcl-white)]' : 'border-[var(--dcl-ink)] bg-[var(--dcl-green)]'}`}>
          Book a call <span aria-hidden="true" className="skc-cta-arrow">→</span>
        </button>
      </div>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" className="fixed right-4 bottom-[90px] z-30 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--dcl-ink)] bg-[#25D366] text-white shadow-[3px_3px_0_0_var(--dcl-ink)] transition-transform hover:scale-105 lg:right-6 lg:bottom-[38px]">
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
          <path d="M16.04 3C9.4 3 4 8.38 4 15.01c0 2.12.55 4.19 1.6 6.01L4 28l7.17-1.88a12.03 12.03 0 0 0 4.87.99h.01C22.68 27.11 28 21.72 28 15.1 28 11.9 26.75 8.9 24.5 6.64A11.93 11.93 0 0 0 16.04 3Zm0 21.97h-.01c-1.78 0-3.52-.48-5.05-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.9 9.9 0 0 1-1.52-5.34c0-5.5 4.5-9.97 10.03-9.97 2.68 0 5.19 1.04 7.08 2.93a9.9 9.9 0 0 1 2.93 7.05c0 5.5-4.5 9.95-10.03 9.95Zm5.5-7.45c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.13 4.53.72.31 1.28.5 1.71.64.72.23 1.37.2 1.89.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.12-.28-.2-.58-.35Z" />
        </svg>
      </a>
    </>
  )
}
