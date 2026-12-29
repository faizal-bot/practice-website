'use client'

import { useEffect, useState } from 'react'
import { OUTCOMES, STAGES } from '../data/content.js'
import { H2, Mark, SECTION, Tag } from '../components/ui.jsx'

const PANEL = 'rounded-[6px] border-2 border-[var(--dcl-ink)] p-6 sm:p-10'

export function Method() {
  const [active, setActive] = useState(0)
  const [picked, setPicked] = useState(false) // a click stops the autoplay for good
  const [paused, setPaused] = useState(false)
  const stage = STAGES[active]

  useEffect(() => {
    if (picked || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setActive((index) => (index + 1) % STAGES.length), 3000)
    return () => clearInterval(timer)
  }, [picked, paused])

  const hold = { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), onFocus: () => setPaused(true), onBlur: () => setPaused(false), onTouchStart: () => setPaused(true) }

  return (
    <section id="method" className={`bg-[var(--dcl-off)] ${SECTION}`}>
      <div className="mx-auto max-w-[1200px]">
        <Tag color="green">How we work</Tag>
        <h2 className={`mt-4 max-w-[760px] ${H2}`}>We build your Brand Intelligence first. <Mark>Then we build the brand.</Mark></h2>
        <p className="mt-5 max-w-[640px] text-[17px] leading-relaxed text-[#5C5C5C] md:text-[19px]">
          Brand Intelligence is our understanding of your buyers: who they are, what holds them back, and what they’ll happily pay for. We build it before we design anything. Then we build one stage at a time, and you approve each one.
        </p>
        <div {...hold} role="tablist" aria-label="Launch stages" className="mt-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible">
          {STAGES.map(({ tab }, index) => (
            <button key={tab} type="button" role="tab" aria-selected={index === active} onClick={() => { setPicked(true); setActive(index) }} className={`min-h-[44px] shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors ${index === active ? 'border-[var(--dcl-ink)] bg-[var(--dcl-ink)] text-[var(--dcl-white)]' : 'border-[var(--dcl-line-strong)] bg-[var(--dcl-white)] text-[var(--dcl-ink)]'}`}>
              {tab}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div data-green={stage.bg === 'var(--dcl-green)' || undefined} className={PANEL} style={{ backgroundColor: stage.bg, color: stage.fg }}>
            <p className="text-[12px] font-semibold uppercase tracking-[0.1em]" style={{ color: stage.muted }}>{stage.badge}</p>
            <h3 className="mt-2 text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[40px]">{stage.title}</h3>
            <p className="mt-3 text-[16px] leading-relaxed">{stage.line}</p>
            <div className="mt-10 flex flex-col gap-1 text-[13px] font-semibold" style={{ color: stage.muted }}>
              {stage.footnote.map((note) => <p key={note}>{note}</p>)}
            </div>
          </div>
          <div className={`${PANEL} bg-[var(--dcl-white)]`}>
            <p className="text-[12px] font-medium uppercase tracking-[0.1em] text-[#6B6B6B]">You get</p>
            <ul className="mt-3 flex flex-col gap-2">
              {stage.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] leading-relaxed">
                  <span aria-hidden="true" className="mt-[6px] h-[10px] w-[10px] shrink-0 rounded-full bg-[var(--dcl-pink)]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-dashed border-[var(--dcl-line-strong)] pt-4 text-[13px]"><span className="font-semibold">Sign-off:</span> {stage.signOff}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const Card = ({ title, body, bg, fg }) => (
  <div className="rounded-[6px] border-2 border-[var(--dcl-ink)] p-6" style={{ backgroundColor: bg, color: fg }}>
    <h3 className="text-[19px] font-semibold">{title}</h3>
    <p className="mt-2 text-[16px] font-medium leading-[1.6]">{body}</p>
  </div>
)

export function Outcomes() {
  return (
    <section className={`bg-[var(--dcl-white)] ${SECTION}`}>
      <div className="mx-auto max-w-[1200px]">
        <Tag color="blue">What you get</Tag>
        <h2 className={`mt-4 max-w-[640px] ${H2}`}>A consumer brand that <Mark>stands out</Mark> and sells.</h2>
        <div className="mt-8 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">{OUTCOMES[0].map((card) => <Card key={card.title} {...card} />)}</div>
          <div className="grid gap-4 md:grid-cols-3">{OUTCOMES[1].map((card) => <Card key={card.title} {...card} />)}</div>
          <div className="rounded-[6px] border-2 border-dashed border-[var(--dcl-ink)] p-6">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-[18px] font-semibold">Films and ads</h3>
              <span className="inline-flex min-h-[24px] items-center rounded-full bg-[var(--dcl-green)] px-3 text-[12px] font-semibold">add-on</span>
            </div>
            <p className="mt-2 text-[14px] leading-relaxed">The idea, the script and short films for Meta, plus static ads in your brand’s look. Sized for feed, stories and reels.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
