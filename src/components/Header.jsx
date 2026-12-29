import { useEffect, useRef, useState } from 'react'
import { COMPANY, SERVICES } from '../data/content.js'
import { GRADIENT, SmartLink } from './ui.jsx'

const LINK = 'text-[13px] font-medium text-[var(--dcl-white)] transition-opacity hover:opacity-70'
const GROUP = 'pt-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--dcl-green)]'
const MOBILE_LINK = 'flex min-h-[44px] items-center text-[15px] font-medium text-[var(--dcl-white)]'

function Dropdown({ label, items, width, open, onToggle, onPick }) {
  return (
    <div className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="true" onClick={onToggle} className={`${LINK} inline-flex min-h-[44px] items-center gap-1`}>
        {label}
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={open ? 'rotate-180' : ''}><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <div className={`absolute left-0 top-full z-50 ${width} rounded-[8px] border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] p-2 shadow-[5px_5px_0_0_var(--dcl-green)]`}>
          {items.map((item) => (
            <SmartLink key={item.label} href={item.href} onClick={onPick} className="block rounded-[6px] px-3 py-2.5 hover:bg-[var(--dcl-off)]">
              <span className="block text-[14px] font-semibold text-[var(--dcl-ink)]">{item.label}</span>
              {item.line && <span className="mt-0.5 block text-[12px] leading-snug text-[#5C5C5C]">{item.line}</span>}
            </SmartLink>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Header({ onBook }) {
  const [menu, setMenu] = useState(false)
  const [drop, setDrop] = useState(null)
  const nav = useRef(null)
  const close = () => { setMenu(false); setDrop(null) }
  const toggle = (name) => () => setDrop((current) => (current === name ? null : name))

  useEffect(() => {
    const outside = (event) => { if (!nav.current?.contains(event.target)) setDrop(null) }
    const escape = (event) => { if (event.key === 'Escape') close() }
    document.addEventListener('mousedown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('mousedown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-[var(--dcl-ink)]">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 md:px-[clamp(16px,4vw,48px)]">
        <SmartLink href="/" onClick={close} aria-label="Brand Kicks home" className="flex min-h-[44px] shrink-0 items-center">
          <img src="/logo.png" alt="Brand Kicks" className="h-8 w-auto" />
        </SmartLink>
        <nav ref={nav} aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <Dropdown label="Services" items={SERVICES} width="w-[300px]" open={drop === 'services'} onToggle={toggle('services')} onPick={close} />
          <Dropdown label="Company" items={COMPANY} width="w-[220px]" open={drop === 'company'} onToggle={toggle('company')} onPick={close} />
          <SmartLink href="/calculators" onClick={close} className={LINK}>Calculators</SmartLink>
        </nav>
        <button type="button" onClick={onBook} className="hidden min-h-[44px] items-center rounded-full bg-[var(--dcl-green)] px-6 text-[13px] font-medium text-[var(--dcl-ink)] hover:opacity-90 lg:inline-flex">
          Book a call
        </button>
        <button type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)} className="flex h-11 w-11 items-center justify-center text-[var(--dcl-white)] lg:hidden">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d={menu ? 'M18 6 6 18M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>
      <div aria-hidden="true" className="h-[2px] w-full" style={{ backgroundImage: GRADIENT }} />
      {menu && (
        <nav aria-label="Mobile" className="fade-up flex max-h-[calc(100dvh-66px)] flex-col gap-1 overflow-y-auto px-5 pb-6 lg:hidden">
          <p className={GROUP}>Services</p>
          {SERVICES.map((item) => <SmartLink key={item.label} href={item.href} onClick={close} className={MOBILE_LINK}>{item.label}</SmartLink>)}
          <p className={GROUP}>Company</p>
          {COMPANY.map((item) => <SmartLink key={item.label} href={item.href} onClick={close} className={MOBILE_LINK}>{item.label}</SmartLink>)}
          <p className={GROUP}>Tools</p>
          <SmartLink href="/calculators" onClick={close} className={MOBILE_LINK}>Calculators</SmartLink>
          <button type="button" onClick={() => { close(); onBook() }} className="mt-2 min-h-[48px] rounded-full bg-[var(--dcl-green)] px-6 text-[13px] font-medium text-[var(--dcl-ink)]">
            Book a call
          </button>
        </nav>
      )}
    </header>
  )
}
