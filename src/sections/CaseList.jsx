'use client'

import { useState } from 'react'
import { CASE_STUDIES, FILTERS } from '../data/cases.js'
import { SITE } from '../data/content.js'
import { CARD, LEAD, Section } from '../components/ui.jsx'
import WhyWait from './WhyWait.jsx'

export default function CaseList() {
  const [filter, setFilter] = useState('All')
  const shown = CASE_STUDIES.filter(({ filters }) => filter === 'All' || filters.includes(filter))

  return (
    <>
      <Section tag="Our work" title="Case studies." as="h1">
        <p className={`mt-4 ${LEAD}`}>Real client work, real numbers.</p>
        <div role="group" aria-label="Filter case studies" className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`min-h-[44px] rounded-full border-2 border-[var(--dcl-ink)] px-4 text-[13px] font-semibold ${filter === name ? 'bg-[var(--dcl-ink)] text-[var(--dcl-white)]' : 'bg-[var(--dcl-white)]'}`}>
              {name}
            </button>
          ))}
        </div>
      </Section>
      <Section tone="off">
        {(filter === 'All' || filter === 'Branding') && <div className="-mt-8 mb-6"><WhyWait category="Brand strategy" /></div>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map(({ slug, name, label, summary, highlights, thumb, credit }) => (
            <article key={slug} className={`${CARD} flex flex-col !p-0 overflow-hidden`}>
              <img src={`/case-study-thumbnails/thumb-${thumb}.webp`} alt={`${name} case study cover`} loading="lazy" className="aspect-video w-full border-b-2 border-[var(--dcl-ink)] object-cover" />
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em]">{label}</p>
                <h2 className="mt-2 text-[22px] font-semibold leading-tight">{name}</h2>
                <p className="mt-3 text-[15px] leading-relaxed">{summary}</p>
                <p className="mt-3 text-[14px] font-semibold">{highlights}</p>
                {credit && <p className="mt-2 text-[13px] italic">{credit}</p>}
                <a href={`${SITE}/case-studies/pdf/${slug}`} className="mt-auto inline-flex min-h-[44px] items-end pt-3 font-semibold hover:underline">
                  Read the case study →<span className="sr-only"> for {name}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
