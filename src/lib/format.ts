/**
 * Locale + timezone-aware formatters using native Intl API.
 *
 * Per Decision D-013: NO date-fns / dayjs. Native Intl is sufficient
 * for all AC-9.3 requirements + 0 bytes bundle cost.
 *
 * Per AC-9.3: Indonesian locale (id-ID), Asia/Jakarta timezone.
 */

const TZ = 'Asia/Jakarta'
const LOCALE = 'id-ID'

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: TZ,
})

const dateShortFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: TZ,
})

const dateTimeFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  timeZone: TZ,
})

const currencyFormatter = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/**
 * Format date as "24 Mei 2026".
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return dateFormatter.format(d)
}

/**
 * Format date as "24/05/2026".
 */
export function formatDateShort(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return dateShortFormatter.format(d)
}

/**
 * Format date+time as "24 Mei 2026, 23:59".
 */
export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return dateTimeFormatter.format(d)
}

/**
 * Format rupiah as "Rp 1.350.000.000".
 *
 * Per Decision D-013 + AC-9.3: separator titik (.) sesuai locale Indonesia.
 * Per AC-6.1: input WAJIB integer (bigint atau Number), JANGAN float.
 */
export function formatRupiah(amount: number | bigint): string {
  return currencyFormatter.format(amount).replace(/\u00a0/g, ' ')
}

/**
 * Format dimensi properti as "4.5 × 21.5 m" (lebar × panjang).
 */
export function formatDimensi(lebar: number, panjang: number): string {
  return `${lebar} × ${panjang} m`
}

/**
 * Format luas (lebar × panjang) as "96.75 m²".
 */
export function formatLuas(lebar: number, panjang: number): string {
  const luas = Math.round(lebar * panjang * 100) / 100
  return `${luas} m²`
}
