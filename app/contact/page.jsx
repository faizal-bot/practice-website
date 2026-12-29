import { BookWithVerdict } from '../../src/components/Shell.jsx'
import { CARD, H2, Highlight, LEAD, OUTLINE_BUTTON, Section, Tag } from '../../src/components/ui.jsx'
import { EMAIL, WHATSAPP } from '../../src/data/content.js'

export const metadata = { title: 'Contact | Brand Kicks' }

const GETS = [
  ['01', 'Your direction', 'Right, needs rework, or needs to change.'],
  ['02', 'Your answers', 'Clear replies to your three questions.'],
  ['03', 'Your scope and price map', 'What to do, in what order, what it costs with us, and a rough budget to run the brand.'],
  ['04', 'Your “don’t spend yet” list', 'Where to hold your money for now.'],
]
const TOPICS = ['Market', 'Customer', 'Positioning', 'Money', 'Go-to-market', 'Brand']

export default function Contact() {
  return (
    <>
      <Section tag="Get in touch">
        <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.08em]">Launch Verdict Call · ₹999</p>
        <h1 className={`mt-3 max-w-[900px] ${H2}`}>Know your direction, your scope and your cost <Highlight color="green">before you spend</Highlight></h1>
        <p className={`mt-4 ${LEAD}`}>60 minutes with Faizal or a senior Brand Kicks strategist. Bring one main question and two more.</p>
        <h2 className="mt-10 text-[20px] font-semibold">What you get</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GETS.map(([number, title, text]) => (
            <div key={number} className={CARD}>
              <p className="text-[12px] font-semibold">{number}</p>
              <h3 className="mt-2 text-[19px] font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-[15px]">You hear the direction on the call. You get all four in writing within 48 hours.</p>
        <h2 className="mt-10 text-[20px] font-semibold">What you can ask about</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {TOPICS.map((topic) => <li key={topic}><Tag>{topic}</Tag></li>)}
        </ul>
        <p className="mt-6 text-[15px]"><strong>Who it is for:</strong> founders about to launch a product or a new line.</p>
        <p className="mt-1 mb-8 text-[15px]"><strong>Not included:</strong> design, names, research reports or a detailed proposal.</p>
        <BookWithVerdict label="Book your verdict →" />
        <h2 className="mt-10 text-[16px] font-semibold">Prefer to message?</h2>
        <p className="mt-1 mb-4 text-[15px]">We reply on WhatsApp.</p>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={OUTLINE_BUTTON}>Message us on WhatsApp →</a>
      </Section>
      <Section tone="off" tag="What happens next" title="One call, then a written verdict">
        <p className={`mt-4 ${LEAD}`}>Book your slot, bring your three questions and get your verdict.</p>
        <p className={`mt-2 ${LEAD}`}>What you do with it is your call.</p>
        <h3 className="mt-8 text-[16px] font-semibold">Contact us</h3>
        <p className="mt-2 text-[15px]">Email: <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></p>
        <p className="mt-1 text-[15px]">WhatsApp: <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="underline">+91 87998 51670</a></p>
        <p className="mt-4 text-[14px]">Brand Kicks™ is operated by Brand Baajaa Baraat.</p>
      </Section>
    </>
  )
}
