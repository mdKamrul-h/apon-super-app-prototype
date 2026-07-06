export function formatTaka(value: number) {
  return `৳ ${new Intl.NumberFormat('bn-BD', {
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value)}`
}

export function formatCompactTaka(value: number) {
  return `৳ ${new Intl.NumberFormat('bn-BD', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)}`
}

export function formatBanglaNumber(value: number | string) {
  return new Intl.NumberFormat('bn-BD').format(Number(value))
}

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}
