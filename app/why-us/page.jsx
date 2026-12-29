import { BookWithVerdict } from '../../src/components/Shell.jsx'
import { CARD, H2, LEAD, Section } from '../../src/components/ui.jsx'
import { Team } from '../../src/sections/Closing.jsx'

export const metadata = { title: 'Why Brand Kicks™ | Brand Kicks' }

const INTRO = [
  'Most agencies start with a brief. We start with evidence. Before we touch a headline or a colour palette, we study your category, define your ICP, and work out the job they’re actually hiring you to do. Then we find out where they hit friction on the way to saying yes, and what they’re willing to pay once they get there. That’s what we call your Brand Intelligence, and nothing gets built until it exists.',
  'It’s why the work holds up under pressure. A campaign built on assumption breaks the moment the category shifts. One built on your Brand Intelligence was already built for that shift, because we understood the job before we touched a single brand code.',
  'Positioning, identity, media, funnels. Every deliverable after this point has to answer to the intelligence we built first. If it doesn’t, we don’t ship it.',
]
const YEARS = [['20+', 'years of advertising'], ['20+', 'years of design'], ['10+', 'years of martech']]
const BELIEFS = ['We don’t follow trends.', 'We don’t copy competitors.', 'We don’t build on assumptions.', 'We start with what is true.', 'We focus on what matters.', 'We build for leverage.']
const COMPARE = [
  ['Consulting-only shops', 'Strategy on paper, no execution'],
  ['Execution-only shops', 'Delivery with no strategic foundation'],
  ['Brand Kicks™', 'Sequenced, end-to-end, strategy and execution, one team'],
]
const SEQUENCE = [['01', 'Brand Intelligence'], ['02', 'Strategy and Identity'], ['03', 'Packaging'], ['04', 'Online store'], ['After launch', 'Growth Engine']]

export default function WhyUs() {
  return (
    <>
      <Section tag="What sets us apart" title="We build your Brand Intelligence first. Everything after is built on it." as="h1">
        <div className="mt-6 max-w-[900px] space-y-4">
          {INTRO.map((text) => <p key={text} className={LEAD}>{text}</p>)}
        </div>
      </Section>
      <Section tone="off" tag="Why Brand Kicks" title="Most agencies have one of these. We built the firm around having all three.">
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {YEARS.map(([value, label]) => (
            <div key={label} className={CARD}>
              <p className="text-[40px] font-light leading-none">{value}</p>
              <p className="mt-3 text-[16px] font-medium">{label}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tag="Our philosophy" title="From first principles, not from trends">
        <ul className="mt-6 space-y-1 text-[17px] font-medium">
          {BELIEFS.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <p className={`mt-6 max-w-[900px] ${LEAD}`}>From first principles, we build strategy that creates clarity, differentiation, and growth. Because brands that imitate become interchangeable. But brands built on truth create lasting advantage.</p>
      </Section>
      <Section tone="off" tag="How we’re different" title="Strategy and execution, one team.">
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {COMPARE.map(([name, text], index) => (
            <div key={name} data-green={index === 2 || undefined} className={`${CARD} ${index === 2 ? '!bg-[var(--dcl-green)]' : ''}`}>
              <h3 className="text-[18px] font-semibold uppercase">{name}</h3>
              <p className="mt-2 text-[15px]">{text}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tag="How we work" title="One sequence, not six vendors.">
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SEQUENCE.map(([step, name]) => (
            <li key={step} className={CARD}>
              <p className="text-[18px] font-semibold">{step}</p>
              <p className="mt-2 text-[15px]">{name}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Team />
      <Section tone="off">
        <h2 className={`mb-6 ${H2}`}>Ready to work with a team that has it all?</h2>
        <BookWithVerdict />
        <p className="mt-3 text-[14px]">No proposal before we’ve spoken.</p>
      </Section>
    </>
  )
}
