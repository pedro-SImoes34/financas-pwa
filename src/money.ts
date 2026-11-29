const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export function formatCents(cents: number): string {
  return brl.format(cents / 100)
}

// "12,50" -> 1250 | "1.234,5" -> 123450 | texto inválido -> null
export function parseToCents(input: string): number | null {
  const normalized = input.trim().replace(/\./g, '').replace(',', '.')
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null

  const [reais, centavos = ''] = normalized.split('.')
  return Number(reais) * 100 + Number(centavos.padEnd(2, '0'))
}

// "2026-11-29" -> "29/11/2026"
export function formatDate(date: string): string {
  const [y, m, d] = date.split('-')
  return `${d}/${m}/${y}`
}

// Data de hoje no fuso local, no formato YYYY-MM-DD
export function todayISO(): string {
  return new Date().toLocaleDateString('sv-SE')
}