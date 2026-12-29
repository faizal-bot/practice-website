import { CARD, LEAD, Section, SmartLink } from '../components/ui.jsx'

const SAMPLE = [
  ['01 · Who buys', 'Working women, 25 to 40, in large cities, who oil their hair on weekends and dread the wash that follows.'],
  ['02 · The job they hire you for', '“Let me care for my hair without losing my Sunday to it.”'],
  ['03 · What stops them', 'It feels greasy, takes two washes to remove, and every label says “natural”, so none of them means much.'],
  ['04 · What they will pay', 'About ₹449 for 200 ml, if it washes out in one go and the label shows what is inside.'],
]
const LABEL = 'text-[12px] font-semibold uppercase tracking-[0.08em]'

export function Sample() {
  return (
    <Section tag="Sample" title="The Brand Intelligence Page">
      <p className={`mt-4 ${LEAD}`}>What we know before we design anything. Illustrative example: a cold-pressed hair oil brand, not a client.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SAMPLE.map(([label, text]) => (
          <div key={label} className={CARD}>
            <h3 className={LABEL}>{label}</h3>
            <p className="mt-3 text-[16px] leading-relaxed">{text}</p>
          </div>
        ))}
        <div data-green className={`${CARD} !bg-[var(--dcl-green)] sm:col-span-2 lg:col-span-4`}>
          <h3 className={LABEL}>05 · The position to own</h3>
          <p className="mt-3 text-[20px] font-semibold">The hair oil that washes out in one wash.</p>
        </div>
      </div>
    </Section>
  )
}

const SERVICE_CARDS = [
  { title: 'Strategy and Identity', line: 'Brand Intelligence, positioning, logo, voice and a brand book.', bg: 'var(--dcl-pop)', fg: 'var(--dcl-ink)' },
  { title: 'Packaging', line: 'A system for your range, every SKU laid out and print-ready.', bg: 'var(--dcl-blue)', fg: 'var(--dcl-white)' },
  { title: 'Shopify store', line: 'Built on your brand codes, mobile-first, tested and launch-ready.', bg: 'var(--dcl-green)', fg: 'var(--dcl-ink)' },
  { title: 'Films and statics', line: 'Meta-ready films and statics in your brand system.', bg: 'var(--dcl-white)', fg: 'var(--dcl-ink)' },
]

export function Services() {
  return (
    <Section id="services" tone="off" tag="Our services" title="What we do for your launch">
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICE_CARDS.map(({ title, line, bg, fg }) => (
          <div key={title} className="rounded-[6px] border-2 border-[var(--dcl-ink)] p-6" style={{ backgroundColor: bg, color: fg }}>
            <h3 className="text-[19px] font-semibold">{title}</h3>
            <p className="mt-2 text-[15px] font-medium leading-relaxed">{line}</p>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[15px] leading-relaxed">A full launch takes 60 to 90 days and usually needs ₹4 lakh or more, before stock and ads. Your own scope and price come with your Launch Verdict.</p>
    </Section>
  )
}

export function AfterLaunch() {
  return (
    <section className="bg-[var(--dcl-off)] px-5 pb-14 md:px-[clamp(16px,4vw,48px)] md:pb-[clamp(56px,8vw,104px)]">
      <div className={`mx-auto max-w-[1200px] ${CARD}`}>
        <h2 className="text-[22px] font-semibold">After launch</h2>
        <p className="mt-2 text-[15px]">When the store is live, we can keep going, as a separate engagement.</p>
        <p className="mt-4 text-[15px] leading-relaxed"><SmartLink href="/services/ads-creative-engine" className="font-semibold underline">Ads Creative Engine</SmartLink>: fresh video and static ads every month.</p>
        <p className="mt-1 text-[15px] leading-relaxed"><SmartLink href="/services/d2c-growth-engine" className="font-semibold underline">D2C Growth Engine</SmartLink>: creative, Meta and Google ads and store support in one monthly plan.</p>
      </div>
    </section>
  )
}
