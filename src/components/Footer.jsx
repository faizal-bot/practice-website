import { ADVISORY, COMPANY, LEGAL, SERVICES } from '../data/content.js'
import { GRADIENT, SmartLink } from './ui.jsx'

function Column({ title, links }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--dcl-green)]">{title}</p>
      <ul className="mt-3 space-y-1">
        {links.map(({ label, href }) => (
          <li key={label}><SmartLink href={href} className="flex min-h-[36px] items-center text-[14px] hover:underline">{label}</SmartLink></li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-[var(--dcl-ink)] px-5 pt-12 pb-32 text-[var(--dcl-white)] md:px-[clamp(16px,4vw,48px)]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img src="/logo.png" alt="Brand Kicks" className="h-10 w-auto" />
            <p className="mt-4 max-w-[320px] text-[14px] leading-[1.6] text-[#BFBFBF]">Strategy, identity, packaging and Shopify for consumer brands. Growth support after launch.</p>
          </div>
          <Column title="Services" links={[...SERVICES, { label: 'Calculators', href: '/calculators' }]} />
          <Column title="Company" links={COMPANY} />
          <Column title="Legal" links={LEGAL} />
        </div>
        <div aria-hidden="true" className="mt-10 h-[2px] w-full" style={{ backgroundImage: GRADIENT }} />
        <p className="mt-6 text-[13px] text-[#BFBFBF]">© 2026 Brand Kicks™</p>
        <p className="mt-3 text-[13px] text-[#BFBFBF]">
          Need a decision more than a build? <a href={ADVISORY} className="font-semibold text-[var(--dcl-green)] hover:underline">Faizal S Shaikh, strategy advisory →</a>
        </p>
      </div>
    </footer>
  )
}
