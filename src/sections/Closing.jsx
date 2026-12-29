'use client'

import { useState } from 'react'
import { ADVISORY, BUILT_FOR, FAQS, NOT_FOR, TEAM, VERDICT } from '../data/content.js'
import { H2, OUTLINE_BUTTON, SECTION } from '../components/ui.jsx'
import { BookButton } from '../components/Shell.jsx'

export function Fit() {
  return (
    <section className="bg-[var(--dcl-white)] px-5 pb-14 md:px-[clamp(16px,4vw,48px)] md:pb-[clamp(56px,8vw,104px)]">
      <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2">
        {[
          { title: 'Built for', items: BUILT_FOR, box: 'bg-[var(--dcl-ink)] text-[var(--dcl-white)]', mark: '+', color: 'var(--dcl-green)' },
          { title: 'Not yet for', items: NOT_FOR, box: 'bg-[var(--dcl-white)]', mark: '×', color: 'var(--dcl-pink)' },
        ].map(({ title, items, box, mark, color }) => (
          <div key={title} className={`rounded-[6px] border-2 border-[var(--dcl-ink)] p-6 ${box}`}>
            <h3 className="text-[20px] font-semibold">{title}</h3>
            <ul className="mt-4 flex flex-col gap-2">
              {items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] leading-relaxed">
                  <span aria-hidden="true" className="font-semibold" style={{ color }}>{mark}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

const AVATAR = [['var(--dcl-green)', 'var(--dcl-ink)'], ['var(--dcl-pop)', 'var(--dcl-ink)'], ['var(--dcl-blue)', 'var(--dcl-white)'], ['var(--dcl-ink)', 'var(--dcl-white)']]

// `lines` adds each person's role line; the home page leaves it out.
export function Team({ lines = false, heading = true, tone = 'white' }) {
  const [all, setAll] = useState(false)
  return (
    <section id="team" className={`${tone === 'off' ? 'bg-[var(--dcl-off)]' : 'bg-[var(--dcl-white)]'} ${SECTION}`}>
      <div className="mx-auto max-w-[1200px]">
        {heading && (
          <>
            <h2 className={H2}>The team behind your build.</h2>
            <p className="mt-3 mb-8 max-w-[560px] text-[17px] leading-relaxed text-[#5C5C5C] md:text-[19px]">One room for strategy, design and tech. No handoffs.</p>
          </>
        )}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {TEAM.map(({ name, role, photo, position, years, line, advisory }, index) => (
            <div key={name} className={index >= 4 && !all ? 'hidden md:block' : undefined}>
              <div className="relative aspect-square overflow-hidden rounded-[6px] border-2 border-[var(--dcl-ink)]" style={{ backgroundColor: AVATAR[index % 4][0], color: AVATAR[index % 4][1] }}>
                <img src={`/images/team/${photo}`} alt={`${name}, ${role}`} loading="lazy" className="h-full w-full object-cover" style={{ objectPosition: position }} />
              </div>
              <p className="mt-3 text-[15px] font-medium">{name}</p>
              <p className="mt-1 text-[12px] text-[#5C5C5C]">{role}</p>
              {lines && line && <p className="mt-2 text-[14px] leading-relaxed">{years && <strong>{years} </strong>}{line}</p>}
              {lines && advisory && <a href={ADVISORY} className="mt-2 inline-block text-[14px] font-semibold hover:underline">Strategy advisory under his own name →</a>}
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center md:hidden">
          <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className={OUTLINE_BUTTON}>{all ? 'View less' : `View more (${TEAM.length - 4})`}</button>
        </div>
      </div>
    </section>
  )
}

export function Faq({ items = FAQS, title = 'Quick answers.', tone = 'off' }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className={`${tone === 'off' ? 'bg-[var(--dcl-off)]' : 'bg-[var(--dcl-white)]'} ${SECTION}`}>
      <div className="mx-auto max-w-[760px]">
        <h2 className={H2}>{title}</h2>
        <div className="mt-8">
          {items.map(({ q, a }, index) => (
            <div key={q} className="border-t border-[var(--dcl-line-strong)]">
              <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)} className="flex min-h-[44px] w-full items-center justify-between gap-4 py-5 text-left">
                <span className="text-[15px] font-medium">{q}</span>
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--dcl-green)]">{open === index ? '−' : '+'}</span>
              </button>
              {open === index && <p className="pb-5 pr-10 text-[14px] leading-relaxed text-[#5C5C5C]">{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Ready() {
  return (
    <section data-green className="bg-[var(--dcl-green)] px-5 py-10 md:px-[clamp(16px,4vw,48px)]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <h2 className="text-[28px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[36px]">Ready to launch?</h2>
        <div className="max-w-[560px]">
          <BookButton />
          <p className="mt-3 text-[13px] leading-relaxed"><strong>{VERDICT.name}</strong> {VERDICT.who} {VERDICT.gets}</p>
        </div>
      </div>
    </section>
  )
}
