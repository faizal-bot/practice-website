'use client'

import { useEffect, useRef, useState } from 'react'
import { SITE, STATS } from '../data/content.js'
import { Mark, SECTION, Tag } from '../components/ui.jsx'
import { BookButton } from '../components/Shell.jsx'

function Film() {
  const video = useRef(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.current.play().catch(() => {})
  }, [])

  return (
    <div className="relative -mx-5 aspect-[9/16] overflow-hidden bg-[var(--dcl-ink)] md:mr-0 md:ml-0 md:aspect-[4/5] md:w-[min(100%,calc((100svh_-_150px)*0.8))] md:-translate-x-12 md:rounded-[10px]">
      <video ref={video} className="h-full w-full object-cover" src="/skincare/hero-film/skincare-hero-film.mp4" muted={muted} loop playsInline preload="metadata" aria-label="Consumer brand launch film" />
      <button type="button" onClick={() => setMuted(!muted)} aria-pressed={!muted} className="absolute bottom-4 left-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] px-4 text-[13px] font-semibold text-[var(--dcl-ink)]">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" fill="currentColor" />
          <path d={muted ? 'm22 9-6 6m0-6 6 6' : 'M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13'} />
        </svg>
        {muted ? 'Unmute' : 'Mute'}
      </button>
    </div>
  )
}

// Counts up from 0 the first time it scrolls into view.
function Count({ to }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now) => {
        const progress = Math.min((now - start) / 1200, 1)
        setShown(Math.round(to * (1 - (1 - progress) ** 3)))
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(ref.current)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to])

  return <span ref={ref}>{shown}</span>
}

export default function Hero() {
  return (
    <>
      <section className="bg-[var(--dcl-white)] px-5 pb-6 pt-14 md:px-[clamp(16px,4vw,48px)] md:py-[clamp(24px,3vw,40px)]">
        <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2 md:items-center md:gap-10">
          <div className="fade-up">
            <Tag color="pink">For founders and leadership teams</Tag>
            <h1 className="mt-5 text-[44px] font-light leading-[1.1] tracking-[-0.04em] [text-wrap:balance] md:text-[clamp(46px,6.4vw,76px)]">
              Launch a consumer brand{' '}
              <span className="rounded-[10px] bg-[var(--dcl-green)] box-decoration-clone px-[0.25em] font-semibold">people choose</span>
            </h1>
            <p className="mt-6 max-w-[40ch] text-[19px] font-medium leading-relaxed md:text-[22px]">
              <Mark>Strategy</Mark>, <Mark>identity</Mark>, <Mark>packaging</Mark> and <Mark>Shopify</Mark>. <span className="whitespace-nowrap">Your agency</span> partner at every step.
            </p>
            <div className="mt-7">
              <BookButton className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--dcl-ink)] px-6 py-3 text-[13px] font-medium text-[var(--dcl-white)] transition-colors duration-200 hover:bg-[var(--dcl-green)] hover:text-[var(--dcl-ink)]" />
            </div>
            <p className="mt-3 max-w-[560px] text-[13px] leading-relaxed">
              <strong>Launch Verdict Call · ₹999.</strong> 60 minutes with Faizal or a senior Brand Kicks strategist.{' '}
              <strong>Know your direction, your scope and your cost before you spend.</strong> Written verdict within 48 hours.
            </p>
          </div>
          <div className="fade-up md:flex md:justify-end">
            <Film />
          </div>
        </div>
      </section>

      <section className="bg-[var(--dcl-off)] px-5 py-10 md:px-[clamp(16px,4vw,48px)] md:py-14">
        <div className="mx-auto grid max-w-[1200px] grid-cols-3 gap-x-3 md:gap-x-4 md:divide-x md:divide-[var(--dcl-line)]">
          {STATS.map(({ value, top, bold }) => (
            <div key={bold} className="md:px-4 md:py-8">
              <p className="text-[clamp(2.25rem,12vw,5rem)] font-light leading-none tracking-[-0.03em] md:text-[clamp(32px,8vw,96px)]">
                <Count to={value} />
                <span className="ml-0.5 inline-block align-top text-[0.4em] font-semibold leading-none text-[var(--dcl-green)]">+</span>
              </p>
              <p className="mt-2 max-w-[16ch] text-[16px] font-medium leading-snug md:mt-3">{top}<br /><span className="font-semibold">{bold}</span></p>
            </div>
          ))}
        </div>
      </section>

      <section className={`bg-[var(--dcl-ink)] text-[var(--dcl-white)] ${SECTION}`}>
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em]">DigiNotice · SaaS · Brand, positioning and GTM</p>
          <h2 className="mt-4 text-[32px] font-light leading-[1.1] tracking-[-0.04em] [text-wrap:balance] md:text-[clamp(32px,4.4vw,52px)]">From zero to <span className="text-[var(--dcl-green)]">2,500 paying customers</span></h2>
          <p className="mt-5 max-w-[760px] text-[16px] leading-relaxed">We built the brand, the position and the go-to-market. 45K+ registrations followed. The same first step, understanding who buys and why, is how we start every consumer brand.</p>
          <a href={`${SITE}/case-studies/pdf/diginotice`} className="mt-4 inline-flex min-h-[44px] items-center text-[15px] font-semibold hover:underline">Read the DigiNotice case study →</a>
        </div>
      </section>
    </>
  )
}
