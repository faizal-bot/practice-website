import Link from 'next/link'

export const SECTION = 'px-5 py-14 md:px-[clamp(16px,4vw,48px)] md:py-[clamp(56px,8vw,104px)]'
export const H2 = 'text-[32px] font-light leading-[1.05] tracking-[-0.04em] text-[var(--dcl-ink)] [text-wrap:balance] md:text-[clamp(32px,4.4vw,52px)]'
export const OUTLINE_BUTTON = 'inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] px-8 text-[16px] font-semibold text-[var(--dcl-ink)] shadow-[3px_3px_0_0_var(--dcl-ink)] transition-[background-color,box-shadow,transform] duration-150 hover:bg-[var(--dcl-pop)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
export const DARK_BUTTON = 'inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--dcl-ink)] px-7 py-3 text-[14px] font-medium text-[var(--dcl-white)] transition-opacity hover:opacity-85'
export const CARD = 'rounded-[6px] border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] p-6'
export const LEAD = 'text-[16px] leading-relaxed text-[#5C5C5C] md:text-[18px]'
export const GRADIENT = 'linear-gradient(90deg, #2D5BFF, #2EFF7B, #FF2E9A, #FF6B1A, #FF2D2D)'

/** Pages of this site change without a full reload; everything else is a normal link. */
export function SmartLink({ href, children, ...props }) {
  if (href.startsWith('/')) return <Link href={href} {...props}>{children}</Link>
  return <a href={href} {...props}>{children}</a>
}

export function Tag({ color, children }) {
  return (
    <span className="inline-flex min-h-[34px] items-center gap-2 rounded-full border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] px-4 py-1 text-[13px] font-semibold text-[var(--dcl-ink)]">
      {color && <span aria-hidden="true" className="h-[10px] w-[10px] shrink-0 rounded-full border border-[var(--dcl-ink)]" style={{ backgroundColor: `var(--dcl-${color})` }} />}
      {children}
    </span>
  )
}

export const Mark = ({ children }) => (
  <span className="rounded-[3px] box-decoration-clone px-[0.15em]" style={{ backgroundColor: 'rgba(46, 255, 123, 0.55)' }}>{children}</span>
)

export const Highlight = ({ color, children }) => (
  <span className="rounded-[8px] box-decoration-clone px-[0.2em] font-semibold" style={{ backgroundColor: `var(--dcl-${color})` }}>{children}</span>
)

/** A page section with an optional tag and heading. */
export function Section({ tone = 'white', tag, color, title, as: Heading = 'h2', className = '', children, ...props }) {
  return (
    <section className={`${tone === 'off' ? 'bg-[var(--dcl-off)]' : 'bg-[var(--dcl-white)]'} ${SECTION} ${className}`} {...props}>
      <div className="mx-auto max-w-[1200px]">
        {tag && <Tag color={color}>{tag}</Tag>}
        {title && <Heading className={`${tag ? 'mt-4' : ''} max-w-[900px] ${H2}`}>{title}</Heading>}
        {children}
      </div>
    </section>
  )
}
