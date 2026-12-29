'use client'

import { useState } from 'react'
import { BookButton } from '../components/Shell.jsx'
import { CARD, Section } from '../components/ui.jsx'
import { CM_RATES, breakeven, margins } from '../data/calculators.js'

const money = (value) => `${value < 0 ? '−' : ''}₹${Math.abs(Math.round(value)).toLocaleString('en-IN')}`
const toNumber = (text) => (text === '' ? null : Number(text))
const valid = (value) => value !== null && Number.isFinite(value) && value >= 0

function NumberField({ id, label, value, onChange, placeholder, hint, max }) {
  const number = toNumber(value)
  const error = number !== null && (!valid(number) || number > max) ? (max ? `Enter a value between 0 and ${max}.` : 'Enter 0 or more.') : null
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-bold uppercase">{label}</label>
      <input id={id} type="number" inputMode="decimal" min="0" max={max} className="field" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} />
      {hint && <p className="mt-1 text-[13px]">{hint}</p>}
      {error && <p className="mt-1 text-[13px] font-semibold text-[var(--dcl-error)]">{error}</p>}
    </div>
  )
}

const Row = ({ label, value, strong }) => (
  <div className={`flex justify-between gap-4 ${strong ? 'text-[20px] font-semibold' : 'text-[14px]'}`}>
    <span>{label}</span>
    <span>{value}</span>
  </div>
)

function useFields(names) {
  const [values, setValues] = useState(Object.fromEntries(names.map((name) => [name, ''])))
  const bind = (name) => ({ id: name, value: values[name], onChange: (value) => setValues((current) => ({ ...current, [name]: value })) })
  return [Object.fromEntries(names.map((name) => [name, toNumber(values[name])])), bind]
}

function Calculator({ id, tone, tag, title, children }) {
  return (
    <Section id={id} tone={tone} tag={tag} title={title}>
      <a href="#top" className="mt-4 inline-flex min-h-[44px] items-center text-[14px] hover:underline">← All Calculators</a>
      <div className="mt-2 grid max-w-[640px] gap-4">{children}</div>
    </Section>
  )
}

export function Breakeven() {
  const [{ aov, cogs, delivery }, bind] = useFields(['aov', 'cogs', 'delivery'])
  const ready = valid(aov) && valid(cogs) && valid(delivery) && aov > 0
  const result = ready ? breakeven(aov, cogs, delivery) : null

  return (
    <Calculator id="breakeven" tone="off" tag="Breakeven calculator" title="Know your real numbers, in seconds.">
      <NumberField {...bind('aov')} label="Average order value (₹)" placeholder="e.g. 1500" />
      <NumberField {...bind('cogs')} label="COGS (cost of goods per order) (₹)" placeholder="e.g. 500" />
      <NumberField {...bind('delivery')} label="Average delivery charge (₹)" placeholder="e.g. 80" />
      <div aria-live="polite">
        {result && (
          <div className={`${CARD} space-y-2`}>
            <Row strong label="Breakeven ROAS" value={result.roas ? result.roas.toFixed(2) : 'Not possible'} />
            <Row strong label="Breakeven CPP" value={money(result.cpp)} />
            {!result.roas && <p className="text-[14px] font-semibold text-[var(--dcl-error)]">Each order loses money before any ad spend.</p>}
            {result.fees.map(({ label, amount }) => <Row key={label} label={label} value={money(amount)} />)}
          </div>
        )}
      </div>
      <p className="text-[14px]">This is your floor, not your target. We set your actual target ROAS with a margin buffer during onboarding.</p>
      <div><BookButton>Request a discovery call →</BookButton></div>
    </Calculator>
  )
}

export function ContributionMargin() {
  const [{ revenue, cogsPercent, adSpend, cod, fixed }, bind] = useFields(['revenue', 'cogsPercent', 'adSpend', 'cod', 'fixed'])
  const codPercent = cod ?? CM_RATES.defaultCod
  const ready = [revenue, cogsPercent, adSpend, codPercent, fixed].every(valid) && cogsPercent <= 100 && codPercent <= 100
  const result = ready ? margins({ revenue, cogsPercent, adSpend, codPercent, fixed }) : null

  return (
    <Calculator id="contribution-margin" tag="CM1 / CM2 / CM3 Calculator" title="Find out where your margin actually goes.">
      <NumberField {...bind('revenue')} label="Monthly revenue (₹)" placeholder="e.g. 1000000" />
      <NumberField {...bind('cogsPercent')} label="COGS (% of selling price)" placeholder="e.g. 35" max={100} />
      <NumberField {...bind('adSpend')} label="Monthly ad spend (₹)" placeholder="e.g. 250000" />
      <NumberField {...bind('cod')} label="COD orders (optional) (%)" placeholder="40" max={100} hint={`% of orders paid on delivery. Leave blank to assume ${CM_RATES.defaultCod}%.`} />
      <NumberField {...bind('fixed')} label="Monthly fixed operating costs (₹)" placeholder="e.g. 150000" />
      <div aria-live="polite">
        {result ? (
          <div className={`${CARD} space-y-3`}>
            {[['CM1', result.cm1, 'after variable fulfillment costs'], ['CM2', result.cm2, 'after marketing spend'], ['CM3', result.cm3, 'after fixed overhead, your true bottom line']].map(([name, value, note]) => (
              <div key={name}>
                <Row strong label={name} value={`${money(value)}${revenue > 0 ? ` (${((value / revenue) * 100).toFixed(1)}%)` : ''}`} />
                <p className="text-[13px]">{note}</p>
              </div>
            ))}
            <p className="border-t border-[var(--dcl-line-strong)] pt-3 text-[13px]">
              Assumes payment gateway fees {CM_RATES.gateway * 100}% and shipping {CM_RATES.shipping * 100}% of revenue, RTO {CM_RATES.rto * 100}% of COD-order revenue, and {codPercent}% COD orders. Figures are estimates based on standard industry rates.
            </p>
          </div>
        ) : (
          <p className="text-[14px]">Fill in the fields above to see your CM1, CM2 and CM3.</p>
        )}
      </div>
      <div><BookButton>Request a discovery call →</BookButton></div>
    </Calculator>
  )
}
