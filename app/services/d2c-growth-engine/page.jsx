import Service from '../../../src/sections/Service.jsx'

export const metadata = { title: 'D2C Growth Engine | Brand Kicks' }

export default function GrowthPage() {
  return (
    <Service
      path="/services/d2c-growth-engine"
      tag="Monthly plan for D2C brands"
      title="One team for your ads, your creative and your store"
      intro="The D2C Growth Engine puts creative production, performance management and Shopify store support into one integrated monthly plan, so the people making your ads, running them and looking after your store work from the same page."
      keywords="Creative production · Performance · Store support"
      included={{
        tag: 'What is in the plan',
        title: 'Everything we deliver each month',
        cards: [
          ['High-velocity creative engine', 'In-house scripting, editing and design', ['12 edited UGC video ads a month: 3 edited ads a week, with scripts, pacing, captions and sound design.', '2 hook variations per video, so you get up to 24 testable video cuts.', '20 static and carousel ads a month: product callouts, comparison graphics, offer banners and review cards.']],
          ['Performance management', null, ['Full-funnel Meta Ads management: daily testing, scaling winners and killing ad fatigue.', 'Branded Google Search and Shopping.', 'Weekly ROAS and MER reporting, with live attribution tracking.']],
          ['Shopify store management', 'Included with the plan', ['New product uploads and collection updates.', 'Homepage and sale banners, and discount codes.', 'Basic checkout and CRO hygiene, plus Pixel and CAPI health.']],
          ['UGC creator shoots', 'Creators are sourced and briefed for you', ['6 to 8 raw UGC creator shoots a month; you ship the creators free products.', 'Your editor cuts 2 distinct video ads from each raw shoot, with different angles, hooks and scripts.', 'That is how all 12 video ads get made without 12 separate creators.']],
        ],
      }}
      audience={['D2C brands that already sell and want to scale paid growth.', 'Founders who want creative, ads and store work handled by one team.', 'Brands tired of briefing a creative agency, a media buyer and a store developer separately.']}
      steps={[
        ['Book a call', 'A short call to understand your brand, your store and what you are trying to grow.'],
        ['We scope the plan', 'We confirm what the creative, performance and store workstreams should cover for your brand.'],
        ['We run the engine', 'Creative ships weekly, ads are tested daily and you get a weekly report on what is working.'],
      ]}
      faqs={[
        ['What do I get each month?', 'Edited UGC video ads, static and carousel ads, full-funnel ad management, weekly reporting and routine Shopify store updates, planned together.'],
        ['Do you handle the Shopify store as well?', 'Yes. Day-to-day store management is part of this plan: product uploads, collections, banners, discount codes, checkout hygiene and tracking health.'],
        ['Who makes the UGC content?', 'Creators are sourced and briefed by us. Our editors then cut multiple distinct ads from each raw shoot.'],
        ['How do I find out what it would cost for my brand?', 'Book a call. We scope the plan around your brand and share the commercials after that conversation.'],
      ]}
    />
  )
}
