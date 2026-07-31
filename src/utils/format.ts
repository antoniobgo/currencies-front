function decimalsForMagnitude(value: number, significantDigits = 4): number {
  if (value === 0) return 2
  const magnitude = Math.floor(Math.log10(Math.abs(value)))
  return Math.max(significantDigits - magnitude - 1, 0)
}

export function formatCurrency(value: number, decimals = decimalsForMagnitude(value)) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function formatPercent(value: number, decimals = 2) {
  const sign = value >= 0 ? '+' : ''
  return `${sign}${formatCurrency(value, decimals)}%`
}
