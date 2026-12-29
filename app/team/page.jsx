import { BookWithVerdict } from '../../src/components/Shell.jsx'
import { H2, LEAD, Section } from '../../src/components/ui.jsx'
import { Team } from '../../src/sections/Closing.jsx'

export const metadata = { title: 'Team | Brand Kicks' }

export default function TeamPage() {
  return (
    <>
      <Section tag="Team" title="The people behind Brand Kicks™." as="h1">
        <p className={`mt-4 ${LEAD}`}>One senior-led team for brand strategy, design, technology and execution.</p>
      </Section>
      <Team lines heading={false} tone="off" />
      <Section>
        <h2 className={`mb-6 max-w-[900px] ${H2}`}>Talk to the team that would actually work on your brand.</h2>
        <BookWithVerdict />
      </Section>
    </>
  )
}
