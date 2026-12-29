import Service from '../../../src/sections/Service.jsx'

export const metadata = { title: 'Ads Creative Engine | Brand Kicks' }

const gallery = (
  <ul aria-label="Ad creative examples" className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
    {Array.from({ length: 21 }, (_, index) => (
      <li key={index}>
        <img src={`/images/creative/ad-${String(index + 1).padStart(2, '0')}.webp`} alt={`Ad creative example ${index + 1}`} loading="lazy" className="aspect-[4/5] w-full rounded-[6px] border-2 border-[var(--dcl-ink)] object-cover" />
      </li>
    ))}
  </ul>
)

export default function AdsPage() {
  return (
    <Service
      path="/services/ads-creative-engine"
      tag="Monthly plan for D2C brands"
      title="A steady stream of ads your audience actually stops for"
      intro="The Ads Creative Engine is high-velocity creative production for D2C growth. We script, edit and design your video and static ads in-house, so your media buyer always has fresh creative to test."
      keywords="UGC video ads · Statics and carousels · In-house team"
      gallery={gallery}
      included={{
        tag: 'What is in the plan',
        title: 'Everything we deliver each month',
        cards: [
          ['Edited UGC video ads', 'Scripted, edited and designed in-house', ['12 edited UGC video ads a month, which is 3 a week.', 'Scripts, pacing, captions and sound design handled by our team.', '2 hook variations per video, giving you up to 24 testable video cuts.']],
          ['Static and carousel ads', null, ['20 static and carousel ads a month, about 1.7 times the video volume.', 'Product callouts and comparison graphics.', 'Offer banners and review cards.']],
          ['UGC creator shoots', 'Sourced and briefed by us', ['6 to 8 raw UGC creator shoots a month; you ship the creators free products.', 'Your editor cuts 2 distinct video ads from each raw shoot, with different angles, hooks and scripts.', 'All 12 video ads are delivered without 12 separate creators.']],
        ],
      }}
      audience={['D2C brands whose ads are tired and need a constant supply of new creative.', 'Teams that run their own media buying and want a dependable creative partner.', 'Founders who want to test more hooks and angles without managing creators themselves.']}
      steps={[
        ['Book a call', 'We look at your products, your current ads and what has and has not worked.'],
        ['We plan the month', 'Angles, hooks and scripts are mapped out, and creators are briefed.'],
        ['Creative ships weekly', 'Edited videos and statics arrive on a steady rhythm, ready to test.'],
      ]}
      faqs={[
        ['Can I use these ads on any platform?', 'The ads are built for performance on paid social, and the formats can be reused across other placements.'],
        ['Do you also run the ads?', 'This plan is the creative production. If you want ad management and store support alongside it, look at the D2C Growth Engine.'],
        ['Do I need to find creators myself?', 'No. We source and brief them. You only ship the creators free products.'],
        ['How do I get a quote?', 'Book a call. We scope the plan around your brand and share the commercials after that conversation.'],
      ]}
    />
  )
}
