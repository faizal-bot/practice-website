// The same rates and formulas as the calculators on brandkicks.co.
export const BREAKEVEN_RATES = [['Payment gateway', 0.02], ['Checkout charges', 0.02], ['Miscellaneous', 0.03]]
export const CM_RATES = { gateway: 0.02, shipping: 0.06, rto: 0.08, defaultCod: 40 }

export function breakeven(aov, cogs, delivery) {
  const fees = BREAKEVEN_RATES.map(([label, rate]) => ({ label: `${label} (${rate * 100}%)`, amount: rate * aov }))
  const cpp = aov - cogs - delivery - fees.reduce((sum, fee) => sum + fee.amount, 0)
  return { fees, cpp, roas: cpp > 0 ? aov / cpp : null }
}

export function margins({ revenue, cogsPercent, adSpend, codPercent, fixed }) {
  const cm1 = revenue - revenue * (cogsPercent / 100) - revenue * CM_RATES.gateway - revenue * CM_RATES.shipping - revenue * (codPercent / 100) * CM_RATES.rto
  const cm2 = cm1 - adSpend
  return { cm1, cm2, cm3: cm2 - fixed }
}
