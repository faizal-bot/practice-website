'use client'

import { useState } from 'react'
import { CASES, PROBLEMS, SITE, TESTIMONIALS } from '../data/content.js'
import WhyWait from './WhyWait.jsx'
import { H2, Highlight, OUTLINE_BUTTON, SECTION, Tag } from '../components/ui.jsx'

const CARD_COLORS = [['var(--dcl-pop)', 'var(--dcl-ink)'], ['var(--dcl-green)', 'var(--dcl-ink)'], ['var(--dcl-blue)', 'var(--dcl-white)']]
const PILL = 'inline-flex min-h-[26px] w-fit items-center rounded-full border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--dcl-ink)]'

const cardStyle = (index) => {
  const [backgroundColor, color] = CARD_COLORS[index % CARD_COLORS.length]
  return { backgroundColor, color, boxShadow: '5px 5px 0 0 var(--dcl-ink)' }
}

// Shows the first six cards, with a button for the rest.
function Grid({ items, sectionId, render }) {
  const [all, setAll] = useState(false)
  const toggle = () => {
    setAll(!all)
    if (all) requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView())
  }

  return (
    <>
      <div className="mt-8 grid gap-6 md:grid-cols-3">{(all ? items : items.slice(0, 6)).map(render)}</div>
      {items.length > 6 && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={toggle} aria-expanded={all} className={OUTLINE_BUTTON}>{all ? 'View less' : 'View more'}</button>
        </div>
      )}
    </>
  )
}

export function Problems() {
  return (
    <section className={`bg-[var(--dcl-white)] ${SECTION}`}>
      <div className="mx-auto max-w-[1200px]">
        <Tag color="pink">Why consumer brands don’t stick</Tag>
        <h2 className={`mt-4 max-w-[720px] ${H2}`}>Don’t be a <Highlight color="pink">me-too</Highlight> consumer brand.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PROBLEMS.map(({ title, body, bg, fg }) => (
            <div key={title} className="rounded-[6px] border border-[var(--dcl-ink)] p-6" style={{ backgroundColor: bg, color: fg }}>
              <h3 className="text-[20px] font-semibold leading-snug">{title}</h3>
              <p className="mt-3 text-[16px] font-medium leading-[1.6]">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CaseStudies() {
  return (
    <section id="case-studies" className={`bg-[var(--dcl-off)] ${SECTION}`}>
      <div className="mx-auto max-w-[1200px]">
        <Tag color="green">Our work</Tag>
        <h2 className={`mt-4 max-w-[720px] ${H2}`}>Consumer brands we have <Highlight color="green">built</Highlight></h2>
        <WhyWait category="Skincare · Brand strategy and positioning" />
        <Grid
          sectionId="case-studies"
          items={CASES}
          render={({ slug, pdf, name, category, line, alt }, index) => (
            <article key={slug} className="flex flex-col overflow-hidden rounded-[6px] border-2 border-[var(--dcl-ink)]" style={cardStyle(index)}>
              <img src={`/case-studies/${slug}-cover.webp`} alt={alt} loading="lazy" className="aspect-[16/9] w-full border-b-2 border-[var(--dcl-ink)] object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <span className={PILL}>{category}</span>
                <h3 className="mt-3 text-[26px] font-semibold leading-none tracking-[-0.03em]">{name}</h3>
                <p className="mt-3 flex-1 text-[15px] font-medium leading-[1.55]">{line}</p>
                <a href={`${SITE}/case-studies/pdf/${pdf ?? slug}`} className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-full border-2 border-[var(--dcl-ink)] bg-[var(--dcl-ink)] px-6 text-[15px] font-semibold text-[var(--dcl-white)] transition-colors hover:bg-[var(--dcl-white)] hover:text-[var(--dcl-ink)]">
                  View case study <span aria-hidden="true">↗</span>
                  <span className="sr-only"> for {name}</span>
                </a>
              </div>
            </article>
          )}
        />
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section id="testimonials" className={`bg-[var(--dcl-white)] ${SECTION}`}>
      <div className="mx-auto max-w-[1200px]">
        <Tag color="pink">In their words</Tag>
        <h2 className={`mt-4 max-w-[720px] ${H2}`}>The positions we built, in the founders’ <Highlight color="pop">words</Highlight></h2>
        <Grid
          sectionId="testimonials"
          items={TESTIMONIALS}
          render={({ brand, position, quote, name, role }, index) => (
            <figure key={brand} className="flex flex-col rounded-[6px] border-2 border-[var(--dcl-ink)] p-6" style={cardStyle(index)}>
              <span className={PILL}>{brand}</span>
              <p className="mt-3 text-[20px] font-semibold leading-[1.15] tracking-[-0.02em]">{position}</p>
              <blockquote className="mt-4 flex-1 text-[15px] font-medium leading-[1.6]">“{quote}”</blockquote>
              <figcaption className="mt-5 border-t-2 border-current pt-4">
                <p className="text-[15px] font-semibold">{name}</p>
                <p className="text-[13px] font-medium opacity-90">{role}</p>
              </figcaption>
            </figure>
          )}
        />
      </div>
    </section>
  )
}
