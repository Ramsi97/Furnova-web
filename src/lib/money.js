// Currencies the admin can choose from in Store Settings.
export const CURRENCIES = [
  ['ETB', 'Ethiopian Birr (ETB)'],
  ['USD', 'US Dollar (USD)'],
  ['EUR', 'Euro (EUR)'],
  ['GBP', 'British Pound (GBP)'],
  ['KES', 'Kenyan Shilling (KES)'],
  ['AED', 'UAE Dirham (AED)'],
]

export const DEFAULT_CURRENCY = 'ETB'

// 12500 → "ETB 12,500"; 99.5 → "ETB 99.50"
export function formatMoney(value, currency = DEFAULT_CURRENCY) {
  if (value === '' || value === null || value === undefined) return ''
  const n = Number(value)
  const whole = Number.isInteger(n)
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || DEFAULT_CURRENCY,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(n)
  } catch {
    return `${currency} ${n.toLocaleString('en-US')}`
  }
}
