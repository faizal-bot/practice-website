import { CARD, LEAD, Section } from '../../../src/components/ui.jsx'
import Service from '../../../src/sections/Service.jsx'

export const metadata = { title: 'Shopify and Website Development | Brand Kicks' }

const site = (name, type, image, url, lines, notes = []) => ({ name, type, image, url, lines, notes })
const WORK = [
  site('ENCE', 'Shopify store', 'ence-store', 'https://ence.in/', ['A Shopify store for perfumes, candles, reed diffusers and closet fragrance bars.', 'A dark, premium look that suits a luxury fragrance brand.', 'Discovery sets and gifting built into the main navigation.']),
  site('Why Wait', 'Shopify store', 'whywait-store', 'https://www.mywhywait.com/', ['The store for India’s first preventive cosmetology brand.', 'Shop by face, body, hair or concern, plus ready-made kits.', 'A bold, colourful homepage that carries the brand story.']),
  site('DigiNotice', 'Website', 'diginotice-site', 'https://diginotice.in/', ['A platform to search, monitor and receive public notices.', 'Search by property, owner or survey number, with due diligence reports.', 'Separate paths for individuals, banks and NBFCs, advocates and corporates.'], ['Built by DigiNotice’s in-house development team', 'Our part: brand, positioning and GTM.']),
  site('DigiNotice app', 'Mobile UI/UX', 'diginotice-app-ux', 'https://diginotice.in/', ['A mobile-first product designed for daily use.', 'Quick actions for district search, daily notices and asset upload.', 'An asset manager that tracks properties and flags new notices.'], ['UI/UX by Prismic Reflections', 'Our part: brand, positioning and GTM.']),
  site('SuperMe', 'Web app', 'superme-web-app', 'https://mysuperme.com/', ['A wellbeing platform to find yoga, coaching and therapy experts.', 'A guided flow from assessment to matched experts to booking a first session.', 'Sessions, experts and profile kept simple in one app navigation.']),
  site('Brand Kicks', 'Website', 'brandkicks-site', 'https://brandkicks.co/', ['Our own site, built to explain the work and book the call.', 'A video-led hero with a clear booking button.', 'Services, case studies and calculators in one place.']),
]

const work = (
  <Section tag="Our work" title="Live sites we have built">
    <p className={`mt-4 ${LEAD}`}>Stores, websites and web apps running today. Where another team built the screens, we say so.</p>
    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {WORK.map(({ name, type, image, url, lines, notes }) => (
        <article key={name} className={`${CARD} flex flex-col !p-0 overflow-hidden`}>
          <img src={`/images/work/${image}.webp`} alt={`${name} screenshot`} loading="lazy" className="aspect-video w-full border-b-2 border-[var(--dcl-ink)] object-cover object-top" />
          <div className="flex flex-1 flex-col p-5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em]">{type}</p>
            <h3 className="mt-2 text-[22px] font-semibold">{name}</h3>
            {lines.map((line) => <p key={line} className="mt-2 text-[15px] leading-relaxed">{line}</p>)}
            {notes.map((note) => <p key={note} className="mt-2 text-[13px] italic">{note}</p>)}
            <a href={url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-[44px] items-end pt-3 font-semibold hover:underline">
              Visit live site<span className="sr-only">: {name} (opens in a new tab)</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  </Section>
)

export default function ShopifyPage() {
  return (
    <Service
      path="/services/shopify-store"
      verdict
      tag="Shopify and web development"
      title="Shopify stores, websites and web apps built to turn visitors into customers"
      intro="We design, build and launch Shopify stores, static and dynamic websites and web apps end to end, all on the same brand foundation: fast, mobile-first, and tracked from day one."
      keywords="Shopify · Websites · Web apps"
      included={{
        tag: 'What is included',
        title: 'Everything we deliver',
        cards: [
          ['What we build', 'Four kinds of build, one brand foundation', ['Static websites: fast, focused sites for a brand, a launch or a campaign.', 'Dynamic websites: sites with content your team manages, such as blogs, listings and forms.', 'Shopify stores: custom stores with product pages built to convert.', 'Web apps: custom products with logins, dashboards and workflows.']],
          ['Design and conversion', 'Built around your brand, not a template default', ['Every page designed to match your brand, whether it is a store, a website or an app.', 'Mobile-first layouts, because most visitors will arrive on a phone.', 'A simple path from landing to enquiry, cart or sign-up, with fewer steps and less friction.']],
          ['Shopify stores', null, ['Homepage, collection, product, cart and content pages, with sections you can edit in the Shopify theme editor.', 'Payment gateways, shipping rates and tax settings configured for your market.', 'Courier, WhatsApp and review app integrations, and product data migrated if you are moving platforms.']],
          ['Websites and web apps', null, ['Static and dynamic websites, with content your team can update.', 'Web apps built on modern frameworks such as React and Next.js.', 'Forms, integrations and logins wherever the product needs them.']],
          ['Speed, tracking and technical setup', 'So you can measure from the first order or enquiry', ['A lightweight build with optimised images, clean structure, metadata and redirects, ready for search.', 'Meta pixel and Google Analytics 4 set up with the key events: purchases, enquiries or sign-ups.', 'Domain, email and policy pages connected and checked before launch.']],
          ['Launch and handover', null, ['Full testing on mobile and desktop, including a test order or test submission, before go-live.', 'A walkthrough so your team can manage products, orders and content.', 'Support after launch while your team settles in.']],
        ],
      }}
      work={work}
      audience={['New brands launching their first online store or website.', 'Brands moving to Shopify, or rebuilding a site that looks dated, loads slowly or is not converting.', 'Teams that need a custom web app built alongside their brand.']}
      steps={[
        ['Book a call', 'We learn about your brand, goals and what the site or app has to do, and recommend the right kind of build.'],
        ['Plan and design', 'We agree the structure and design direction, then design the key pages for your approval.'],
        ['Build and integrate', 'We build the store, site or app, add your content and connect payments, forms and tracking.'],
        ['Test and launch', 'We test everything end to end, go live, and hand it over to your team.'],
      ]}
      faqs={[
        ['Which kind of build do I need?', 'It depends on what it has to do. A static website suits a focused brand or campaign site, a dynamic website suits content that changes, a Shopify store suits selling products, and a web app suits a custom product. We recommend one on the call.'],
        ['Can you move my existing store or website?', 'Yes. We can migrate your products, content and customer data, and set up redirects so you keep your search visibility.'],
        ['Will I be able to edit it myself?', 'Shopify stores are built on Shopify’s theme editor, so you can update products, banners and content without a developer. For websites, we agree how your team edits content before the build starts, and we walk your team through it.'],
        ['Do you set up payments and shipping?', 'For Shopify stores, yes. We configure your payment gateways, shipping rates, taxes and the integrations you use, then test a real order flow.'],
        ['Can you also run ads and creative?', 'Yes. The D2C Growth Engine and the Ads Creative Engine work alongside a new store or website.'],
        ['How do I get a quote?', 'Book a call. We scope the build around your brand and requirements and share the commercials after that conversation.'],
      ]}
    />
  )
}
