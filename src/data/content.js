// All page text lives here.

// Case study documents and legal pages only exist on the main site, so they are linked there.
export const SITE = 'https://brandkicks.co'
export const WHATSAPP = `https://wa.me/918799851670?text=${encodeURIComponent('Hi Brand Kicks, I would like to know more about the services you provide.')}`

export const SERVICES = [
  { label: 'Brand Launch', href: '/', line: 'Launch your consumer brand with a strategy call, from idea to first sale.' },
  { label: 'D2C Growth Engine', href: '/services/d2c-growth-engine', line: 'Creative production, performance and store support, run as one monthly plan.' },
  { label: 'Ads Creative Engine', href: '/services/ads-creative-engine', line: 'High-velocity creative production for D2C growth: video and static ads, every month.' },
  { label: 'Shopify / Website', href: '/services/shopify-store', line: 'Shopify stores, websites and web apps, designed, built and launched for your brand.' },
]

export const COMPANY = [
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Why us', href: '/why-us' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
]

export const LEGAL = [
  { label: 'Privacy', href: `${SITE}/privacy` },
  { label: 'Terms', href: `${SITE}/terms` },
  { label: 'Refund and cancellation', href: `${SITE}/refund-policy` },
]

export const ADVISORY = `${SITE}/faizalsshaikh`
export const EMAIL = 'faizal@brandkicks.co'

export const VERDICT = {
  name: 'Launch Verdict Call · ₹999.',
  who: '60 minutes with Faizal or a senior Brand Kicks strategist.',
  gets: 'You get your direction, your answers, your scope and price map, a rough budget to run the brand, and what not to spend on yet.',
}

// Why Wait has no published case study yet. Add its address here to show the link.
export const WHY_WAIT = {
  title: 'Why Wait: claiming Preventive Cosmetology',
  body: 'Most skincare starts after the problem. Why Wait starts before. We found the open space, named it Preventive Cosmetology, and built the positioning and messaging around one idea: care before concern.',
  tags: 'White space · ICP · Positioning · Messaging architecture',
  image: '/images/work/whywait-store.webp',
  alt: 'The Why Wait online store homepage',
  href: null,
}

export const STATS = [
  { value: 20, top: 'years in', bold: 'strategy' },
  { value: 20, top: 'years in', bold: 'design' },
  { value: 10, top: 'years in', bold: 'MarTech' },
]

export const PROBLEMS = [
  { title: 'A great product. No reason to pick it.', body: 'A strong product alone gives buyers no reason to choose you. You need a reason to be chosen, and it can’t be price.', bg: 'var(--dcl-green)', fg: 'var(--dcl-ink)' },
  { title: 'A pack that looks like the rest.', body: 'People pick up what looks premium and feels distinct. A pack that looks like every other one gets passed over, however good the product is.', bg: 'var(--dcl-blue)', fg: 'var(--dcl-white)' },
  { title: 'Ads that land on a weak store.', body: 'An ad gets the click. The store has to close the sale. We build the brand first, then the store, then the ads.', bg: 'var(--dcl-pop)', fg: 'var(--dcl-ink)' },
]

// `pdf` is only needed where the case study address differs from the image name.
export const CASES = [
  { slug: 'maie', name: 'Maie', category: 'Food and tea', line: 'Brand identity under the line “savouring motherly love”, with packaging for tea boxes and atta, besan and spice pouches.', alt: 'Maie Balam Immunity Tea boxes in deep blue packaging on a stone table beside fresh ginger' },
  { slug: 'alrt', name: 'ALRT', category: 'Energy drink', line: 'An energy drink brand built on the idea “Always Alert”, with can designs across flavours, outdoor ads and lifestyle visuals.', alt: 'A neon green ALRT Lemony energy drink can on black rock with ice and water splashes' },
  { slug: 'khandesh-king', name: 'Khandesh King', category: 'Millet and high-protein food', line: 'A brand built on “Royal Meals. Real Nutrition.”, with its manifesto, visual identity, packaging range and shelf and store presence.', alt: 'Khandesh King high-protein mix pouches in purple, teal and copper on a shop counter' },
  { slug: 'topchi', name: 'Topchi', category: 'Craft beer', line: 'Positioning for a craft beer for the young and adventurous, with a logo and symbol system and packaging.', alt: 'Two beer mugs with the Topchi Handcrafted Beer logo clinking in a toast' },
  { slug: 'maccao', name: 'Maccao', category: 'Chocolate', line: 'Brand identity and website for an artisanal, health-forward chocolate brand with no white sugar.', alt: 'Maccao almond brittle chocolate packs in cream and gold on a dark maroon background' },
  { slug: 'sarvaangi', name: 'Sarvaangi', category: 'Sarees', line: 'A heritage-led identity for a saree brand, from sketches and the logo mark to a full brand system.', alt: 'A Sarvaangi saree campaign on a night-time billboard with the Sarvaangi logo' },
  { slug: 'etiquette', name: 'Etiquette', category: 'Ethnic wear', line: 'Positioning and the big idea “Powerfully You. Seamlessly Indian.” for an ethnic-wear brand, with a phased go-to-market roadmap.', alt: 'The Etiquette ethnic-wear website on a laptop showing a premium collection banner' },
  { slug: 'super-me', name: 'Super Me', category: 'Wellness', line: 'Brand strategy, web app design and Meta and Google ads for a European wellness brand, built around “Becoming More, Every Day.”', alt: 'The Super Me wellness web app on a laptop and three phones showing the expert-matching flow' },
  { slug: 'diginotice', name: 'DigiNotice', category: 'AI public notice search', line: "Built DigiNotice's brand, positioning and growth engine from zero into a diligence layer for lawyers and banks.", alt: 'A phone home screen with the DigiNotice app icon beside the words AI-Powered Public Notice Search Platform.' },
  { slug: 'astara', name: 'Astara', category: 'Luxury resort', line: 'Brand strategy, naming and tagline, and a full verbal and visual identity for a luxury urban club resort.', alt: 'Astara resort brand identity.' },
  { slug: 'conraaga', name: 'Conraaga', category: 'Travel', line: 'A travel brand built around “Where Every Travel is a Melody.”, from positioning to a full visual language.', alt: 'Conraaga travel brand identity in blue and lime.' },
  { slug: 'tms-bharat', pdf: 'tms', name: 'TMS Bharat', category: 'Heavy equipment', line: 'A legacy equipment brand evolved into a modern identity, with brand architecture, positioning, logo and emblem.', alt: 'TMS Bharat brand identity.' },
  { slug: 'tedx-godapark', pdf: 'tedx', name: 'TEDx GodaPark', category: 'Event branding', line: 'One visual idea extended across digital, print, outdoor and the event venue.', alt: 'TEDx GodaPark event branding on a stage and a laptop.' },
  { slug: 'hindustan', pdf: 'hindusthan', name: 'Hindustan', category: 'Precast concrete', line: 'A legacy precast concrete business moved to a stronger, modern B2B brand, from positioning to verbal and visual identity.', alt: 'Hindustan precast concrete brand identity.' },
  { slug: 'narad', name: 'Narad', category: 'Market intelligence', line: 'A brand for conversational market intelligence, built on cultural codes, audience personas and the idea “Whispers of Wisdom”.', alt: 'Narad brand identity in deep teal.' },
]

export const TESTIMONIALS = [
  { brand: 'DigiNotice', position: 'India’s public notice intelligence layer.', quote: 'Brand Kicks took a product with four different buyers and gave us one position.', name: 'Yashpal Baviskar', role: 'Co-Founder' },
  { brand: 'Super Me', position: 'Marketplaces sell access. We sell judgment.', quote: 'Brand Kicks defined the territory Super Me can own.', name: 'Sriram Natarajan', role: 'Co-Founder' },
  { brand: 'Why Wait', position: 'Care before concern.', quote: 'Brand Kicks gave it structure and a clear position, and confirmed it could carry the brand.', name: 'Amandeep Singh', role: 'Founder' },
  { brand: 'Khandesh King', position: 'Everyday royal nutrition, grown with farmer pride.', quote: 'Brand Kicks gave Khandesh King one idea to build on: everyday royal nutrition, rooted in farmer pride. It now runs from the positioning through to the packaging.', name: 'Chetan Metkar', role: 'Marketing Head' },
  { brand: 'Conraaga', position: 'Soulful journeys, tuned to the rhythm of the place.', quote: 'Brand Kicks gave Conraaga a position we can stand behind: soulful journeys, crafted to the rhythm of a place.', name: 'Swapnil Mani', role: 'Founder' },
  { brand: 'Hindustan', position: 'Paving the way to infrastructure that is beautiful and functional.', quote: 'Paving the Way gave Hindustan one line for everything we do, from technology to how we serve our customers.', name: 'Jugal Tank', role: 'Managing Director' },
  { brand: 'Topchi', position: 'Craft beer for people who would rather explore than follow.', quote: 'Brand Kicks gave Topchi a clear attitude to build on: craft beer for people who would rather explore than follow.', name: 'Abhishek', role: 'Founder' },
  { brand: 'Narad', position: 'Market intelligence, told as “Whispers of Wisdom”.', quote: 'Brand Kicks shaped Narad around one idea, Whispers of Wisdom, and gave market intelligence a story to tell.', name: 'Nilesh Kulkarni', role: 'Founder' },
  { brand: 'Sarvaangi', position: 'Every Paithani carries the legacy of five Rashtrapati award-winning designs.', quote: 'Brand Kicks put the legacy of our award-winning designs at the centre of the brand.', name: 'Apurva Bhandge', role: 'Founder' },
]

const soft = 'rgba(10,10,10,0.7)'
export const STAGES = [
  { tab: '01 Brand Intelligence', badge: 'Stage 01', title: 'Brand Intelligence', line: 'We get to know your buyer before we design anything.', footnote: ['Included in Strategy and Identity.'], items: ['Who buys a brand like yours, and why', 'What holds them back', 'What they’ll happily pay for', 'Where your brand can stand out'], signOff: 'Every stage after this answers to it. If it doesn’t, we don’t ship it.', bg: 'var(--dcl-green)', fg: 'var(--dcl-ink)', muted: soft },
  { tab: '02 Strategy and Identity', badge: 'Stage 02', title: 'Strategy and Identity', line: 'A clear reason to buy you, and a look people remember.', footnote: ['One stage, delivered together.', 'Built on your Brand Intelligence.'], items: ['What your brand stands for, in one line', 'What to say to each type of buyer', 'Logo, colours and fonts', 'Your brand’s voice', 'A brand book, included'], signOff: 'You approve it before we start packaging.', bg: 'var(--dcl-pop)', fg: 'var(--dcl-ink)', muted: 'rgba(10,10,10,0.85)' },
  { tab: '03 Packaging', badge: 'Stage 03', title: 'Packaging', line: 'The first thing they touch.', footnote: ['Printing stays with your printer.', 'Built on your Brand Intelligence.'], items: ['A pack design for your whole range', 'Every product laid out', 'Ingredients and how to use, easy to read', 'Files ready for your printer'], signOff: 'You approve the artwork before printing.', bg: 'var(--dcl-blue)', fg: 'var(--dcl-white)', muted: 'rgba(255,255,255,0.95)' },
  { tab: '04 Online store', badge: 'Stage 04', title: 'Online store', line: 'A store that sells.', footnote: ['Built on your Brand Intelligence.'], items: ['A Shopify store in your brand’s look', 'Product pages that show what’s inside and how to use it', 'Bundles and kits', 'Built for phones first, tested before launch'], signOff: 'You approve the store before it goes live.', bg: 'var(--dcl-ink)', fg: 'var(--dcl-white)', muted: 'rgba(255,255,255,0.75)' },
  { tab: 'Films and ads (add-on)', badge: 'Add-on', title: 'Films and ads', line: 'Ads that look like your brand.', footnote: ['Priced after we know what you need.', 'Built on your Brand Intelligence.'], items: ['The idea and the script', 'Short films made for Meta', 'Static ads in your brand’s look', 'Sizes for feed, stories and reels'], signOff: 'You approve the final cut before we deliver.', bg: 'var(--dcl-green)', fg: 'var(--dcl-ink)', muted: soft },
]

export const OUTCOMES = [
  [
    { title: 'Brand Intelligence', body: 'Our understanding of who buys, what holds them back and what they’ll happily pay for. Everything else is built on it.', bg: 'var(--dcl-ink)', fg: 'var(--dcl-white)' },
    { title: 'A reason to pick you', body: 'One clear line on why people should choose your brand, said the right way to each type of buyer.', bg: 'var(--dcl-green)', fg: 'var(--dcl-ink)' },
  ],
  [
    { title: 'A look people remember', body: 'Logo, colours, fonts, your brand’s voice and a brand book.', bg: 'var(--dcl-pop)', fg: 'var(--dcl-ink)' },
    { title: 'Packs people pick up', body: 'A design for every product in your range, with files ready for your printer.', bg: 'var(--dcl-blue)', fg: 'var(--dcl-white)' },
    { title: 'A store that sells', body: 'A Shopify store in your brand’s look, made for phones and tested before launch.', bg: 'var(--dcl-off)', fg: 'var(--dcl-ink)' },
  ],
]

export const BUILT_FOR = [
  'Founders launching a consumer product brand',
  'A product and a manufacturer in place, or close to it',
  'Teams who want one partner from brand to store',
]

export const NOT_FOR = [
  'Brands without a product or manufacturer yet. Not ready to build? Start with the Launch Verdict.',
  'Formulation, product development, licensing or regulatory help, which stay with you and your manufacturer',
  'A logo on its own',
]

export const TEAM = [
  { name: 'Faizal S Shaikh', role: 'Founder Director, Brand Strategy', photo: 'faizal-s-shaikh.jpg', years: '20+ years.', line: 'Leads every engagement.', advisory: true },
  { name: 'Akkshay Gore', role: 'Design Director', photo: 'akkshay-gore.webp', years: '9 years.', line: 'Leads identity, packaging and store design.', position: '50% 20%' },
  { name: 'Prashaant Pekhale', role: 'MarTech Director', photo: 'prashaant-pekhale.webp', years: '6 years.', line: 'Leads performance marketing, tracking and MarTech.' },
  { name: 'Simran Shah', role: 'Account Director', photo: 'simran-shah.jpg', line: 'Runs your project and keeps each sign-off on track.' },
  { name: 'Swapna Shaikh', role: 'Finance Director', photo: 'swapna-shaikh.webp' },
  { name: 'Sakshi Gore', role: 'Growth Lead', photo: 'sakshi-gore.webp' },
  { name: 'Siddhi Sandkhore', role: 'Brand Executive', photo: 'siddhi-sandkhore.webp' },
  { name: 'Sayee Deshpande', role: 'Brand Planning', photo: 'sayee.webp', position: '50% 18%' },
  { name: 'Swaraj Bhosale', role: 'Brand Executive', photo: 'swaraj.webp' },
]

export const FAQS = [
  { q: 'What is Brand Intelligence?', a: 'It is the first build. We study your category, define your ICP and the job they hire your brand to do, find where they hesitate before saying yes, and work out what they will pay. Strategy, identity and packaging answer to it.' },
  { q: 'How long does it take?', a: 'The full build, from Brand Intelligence to a launch-ready store, takes 60 to 90 days. Each stage is signed off by you before the next one starts.' },
  { q: 'Do you help with product development, manufacturing or licences?', a: 'No. Formulation, product development, manufacturing, licensing and regulatory approvals stay with you and your manufacturer. We build the brand, the packaging and the store around your product.' },
  { q: 'Do you handle packaging production?', a: 'We deliver print-ready artwork for every SKU. Printing and production stay with your vendor.' },
  { q: 'Can I buy only one stage?', a: 'Yes. Take only the stages you need. Brand Intelligence is included inside Strategy and Identity.' },
  { q: 'What happens after I book a call?', a: 'You share your name and number, answer two quick questions, pick a time and pay. Bring one main question and two more. You hear your direction on the call and get the written verdict within 48 hours.' },
  { q: 'What do I get for ₹999?', a: 'Your direction, answers to your three questions, a scope and price map, a rough budget to run the brand, and a list of what not to spend on yet.' },
  { q: 'Do you run ads after launch?', a: 'Yes, as a separate engagement at a separate cost, once you ask for it. Meta films and statics are built on the brand we have already made.' },
]

// Questions in the booking pop-up.
export const PRODUCT_OPTIONS = ['Yes', 'Close', 'Not yet']
export const TIMING_OPTIONS = ['Within 3 months', '3 to 6 months', 'Later']
