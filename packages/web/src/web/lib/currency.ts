// EUR is the baseline. Every other currency is derived from the EUR price with one formula:
// ceil(EUR × rate / 10) × 10 — always rounded UP to the next 10.
// Rates: mid-market, 16 Nov 2026 (Bloomberg / ECB reference 13 Nov 2026). Update here only.
export const ratesDate = '2026-11-16';
export const ratesDateLabel = (language: string) => new Date(`${ratesDate}T12:00:00Z`).toLocaleDateString(language === 'el' ? 'el-GR' : language === 'de' ? 'de-DE' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const currencies = ['EUR', 'USD', 'GBP', 'CHF'] as const;
export type Currency = (typeof currencies)[number];
export const rates: Record<Currency, number> = { EUR: 1, USD: 1.1008, GBP: 0.8342, CHF: 0.925 };
export const symbols: Record<Currency, string> = { EUR: '€', USD: '$', GBP: '£', CHF: 'CHF' };
export const currencyNames: Record<Currency, string> = { EUR: 'Euro', USD: 'US dollar', GBP: 'British pound', CHF: 'Swiss franc' };

export const isCurrency = (value: unknown): value is Currency => currencies.includes(value as Currency);

/** Convert a EUR baseline amount. Non-EUR amounts are always rounded up to the next 10. */
export function convert(eur: number, currency: Currency) {
  if (currency === 'EUR' || eur === 0) return eur;
  return Math.ceil((eur * rates[currency]) / 10) * 10;
}

/** Saving of the annual care plan versus twelve monthly payments, per currency. */
export const annualSaving = (currency: Currency) => convert(100, currency) * 12 - convert(1000, currency);

/** "€300", "$340", "£260", "CHF 280"; German style "300 €", "280 CHF". */
export function formatMoney(eur: number, currency: Currency, style: 'en' | 'de' = 'en') {
  return formatValue(convert(eur, currency), currency, style);
}

/** Formats an amount that is already in the target currency. */
export function formatValue(value: number, currency: Currency, style: 'en' | 'de' = 'en') {
  if (style === 'de') return `${value.toLocaleString('de-DE')} ${symbols[currency]}`;
  const number = value.toLocaleString('en-US');
  return currency === 'CHF' ? `CHF ${number}` : `${symbols[currency]}${number}`;
}

const EN = '\\d{1,3}(?:,\\d{3})+|\\d+';
const DE = '\\d{1,3}(?:\\.\\d{3})+|\\d+';
const num = (raw: string, style: 'en' | 'de') => Number(raw.replace(style === 'en' ? /,/g : /\./g, ''));

/**
 * Rewrites EUR prices inside copy into the chosen currency.
 * Drops legacy dual "€300 / $300" companions first, then converts every EUR amount
 * ("€1,000", "€500–€1,000", "1.000 €"). Plain "$0" (Runable plans) has no € and stays untouched.
 */
export function localizePrices(text: string, currency: Currency) {
  if (!text.includes('€')) return text;
  return text
    .replace(new RegExp(`\\s*/\\s*\\$(?:${EN})(?:\\s*[–-]\\s*\\$(?:${EN}))?\\+?`, 'g'), '')
    .replace(new RegExp(`\\s*/\\s*(?:${DE}) \\$`, 'g'), '')
    .replace(new RegExp(`€(${EN})`, 'g'), (_, raw: string) => formatMoney(num(raw, 'en'), currency, 'en'))
    .replace(new RegExp(`(${DE}) €`, 'g'), (_, raw: string) => formatMoney(num(raw, 'de'), currency, 'de'));
}
