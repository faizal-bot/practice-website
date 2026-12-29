import { BookButton, BookWithVerdict } from '../components/Shell.jsx'
import { CARD, H2, LEAD, Section, SmartLink } from '../components/ui.jsx'
import { SERVICES } from '../data/content.js'
import { Faq } from './Closing.jsx'

// The layout shared by the three service pages. `verdict` adds the Launch Verdict line under the booking buttons.
export default function Service({ path, tag, title, intro, keywords, gallery, included, work, audience, steps, faqs, verdict = false }) {
  const Book = verdict ? BookWithVerdict : BookButton
  const others = SERVICES.filter(({ href }) => href !== '/' && href !== path)

  return (
    <>
      <Section tag={tag} title={title} as="h1">
        <p className={`mt-5 max-w-[900px] ${LEAD}`}>{intro}</p>
        <p className="mt-4 mb-5 text-[14px] font-semibold uppercase">{keywords}</p>
        <Book />
        {gallery}
      </Section>
      <Section tone="off" tag={included.tag} title={included.title}>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {included.cards.map(([name, lead, lines]) => (
            <div key={name} className={CARD}>
              <h3 className="text-[19px] font-semibold">{name}</h3>
              {lead && <p className="mt-2 text-[14px] font-semibold">{lead}</p>}
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                {lines.map((line) => <li key={line}>{line}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>
      {work}
      <Section tag="Who it is for" title="Built for brands that want to grow">
        <ul className={`mt-6 space-y-2 ${LEAD}`}>
          {audience.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </Section>
      <Section tone="off" tag="How it works" title="From first call to first delivery">
        <ol className={`mt-8 grid gap-4 md:grid-cols-2 ${steps.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
          {steps.map(([name, text], index) => (
            <li key={name} className={CARD}>
              <h3 className="text-[18px] font-semibold">{index + 1}. {name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Faq title="Good to know" tone="white" items={faqs.map(([q, a]) => ({ q, a }))} />
      <section className="bg-[var(--dcl-white)] px-5 pb-14 md:px-[clamp(16px,4vw,48px)]">
        <div className="mx-auto max-w-[760px]">
          <h2 className="text-[18px] font-semibold">More services</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {others.map(({ label, line, href }) => (
              <SmartLink key={href} href={href} className={`${CARD} block hover:!bg-[var(--dcl-off)]`}>
                <span className="block text-[19px] font-semibold">{label}</span>
                <span className="mt-2 block text-[14px] leading-relaxed">{line}</span>
                <span className="mt-3 block text-[14px] font-semibold">Learn more</span>
              </SmartLink>
            ))}
          </div>
        </div>
      </section>
      <Section tone="off">
        <h2 className={`mb-6 ${H2}`}>Ready to talk about your brand?</h2>
        <Book />
      </Section>
    </>
  )
}
