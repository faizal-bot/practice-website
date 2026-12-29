import { CARD, Section } from '../../src/components/ui.jsx'
import { Breakeven, ContributionMargin } from '../../src/sections/Calculators.jsx'

export const metadata = { title: 'Calculators | Brand Kicks' }

const TOOLS = [
  ['#breakeven', 'Breakeven ROAS & CPP Calculator', 'Find your real breakeven numbers before scaling ad spend.'],
  ['#contribution-margin', 'CM1 / CM2 / CM3 Calculator', 'Find your real contribution margin at every level, product, acquisition, and operations.'],
]

export default function CalculatorsPage() {
  return (
    <>
      <Section tag="Free tools" title="Real numbers, before you spend a rupee on ads." as="h1">
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {TOOLS.map(([href, name, text]) => (
            <a key={href} href={href} className={`${CARD} block hover:!bg-[var(--dcl-off)]`}>
              <span className="block text-[19px] font-semibold">{name}</span>
              <span className="mt-2 block text-[15px]">{text}</span>
              <span className="mt-3 block font-semibold">Try it →</span>
            </a>
          ))}
        </div>
      </Section>
      <Breakeven />
      <ContributionMargin />
    </>
  )
}
