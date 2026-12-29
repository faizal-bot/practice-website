import { WHY_WAIT } from '../data/content.js'

export default function WhyWait({ category }) {
  const { title, body, tags, image, alt, href } = WHY_WAIT
  return (
    <article className="mt-8 grid overflow-hidden rounded-[6px] border-2 border-[var(--dcl-ink)] bg-[var(--dcl-white)] md:grid-cols-[3fr_2fr] md:items-center">
      <div className="p-6 md:p-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em]">{category}</p>
        <h3 className="mt-3 text-[28px] font-light leading-[1.1] tracking-[-0.03em] md:text-[34px]">{title}</h3>
        <p className="mt-4 text-[15px] leading-relaxed">{body}</p>
        <p className="mt-4 text-[14px] font-semibold">{tags}</p>
        {href && <a href={href} className="mt-3 inline-flex min-h-[44px] items-center font-semibold hover:underline">Read the case study →</a>}
      </div>
      <img src={image} alt={alt} loading="lazy" className="aspect-square w-full border-t-2 border-[var(--dcl-ink)] object-cover object-right md:border-t-0 md:border-l-2" />
    </article>
  )
}
