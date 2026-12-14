import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { annualSaving, convert, formatValue, currencies, currencyNames, formatMoney, isCurrency, localizePrices, symbols, type Currency } from '../lib/currency';

type CurrencyValue = {
  currency: Currency;
  setCurrency: (value: Currency) => void;
  /** Formatted price for a EUR baseline amount. */
  price: (eur: number) => string;
  /** Converted number for a EUR baseline amount. */
  amount: (eur: number) => number;
  /** Rewrites EUR prices inside a copy string. */
  localize: (text: string) => string;
  /** Annual care saving vs. twelve monthly payments, already formatted. */
  saving: string;
};
const fallback: CurrencyValue = { currency: 'EUR', setCurrency: () => {}, price: (eur) => formatMoney(eur, 'EUR'), amount: (eur) => eur, localize: (text) => localizePrices(text, 'EUR'), saving: formatValue(annualSaving('EUR'), 'EUR') };
const CurrencyContext = createContext<CurrencyValue>(fallback);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>(() => {
    try { const stored = localStorage.getItem('moodiac-currency'); return isCurrency(stored) ? stored : 'EUR'; } catch { return 'EUR'; }
  });
  useEffect(() => {
    try { localStorage.setItem('moodiac-currency', currency); } catch { /* Restricted storage. */ }
  }, [currency]);
  const value: CurrencyValue = {
    currency,
    setCurrency,
    price: (eur) => formatMoney(eur, currency),
    amount: (eur) => convert(eur, currency),
    localize: (text) => localizePrices(text, currency),
    saving: formatValue(annualSaving(currency), currency),
  };
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
export const useCurrency = () => useContext(CurrencyContext);

export function Money({ amount }: { amount: number }) {
  const { price } = useCurrency();
  return <>{price(amount)}</>;
}

/** Header dropdown, same pattern and styling as the language menu. Symbols only. */
export function CurrencySwitch({ label }: { label: string }) {
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pointerType = useRef('');
  const id = useId();
  const others = currencies.filter((code) => code !== currency);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!root.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  const focusOption = (index: number) => requestAnimationFrame(() => {
    root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')[index]?.focus();
  });
  return <div ref={root} className="language-switch currency-switch"
    onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(true); }}
    onPointerLeave={(event) => { if (event.pointerType === 'mouse') setOpen(false); }}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false); }}>
    <button ref={trigger} type="button" className={`language-current currency-current ${currency === 'CHF' ? 'is-long' : ''}`}
      aria-label={`${label}: ${currency}`} title={`${currencyNames[currency]} (${currency})`} aria-haspopup="menu"
      aria-expanded={open} aria-controls={id} data-currency={currency}
      onPointerDown={(event) => { pointerType.current = event.pointerType; }}
      onClick={() => { const mouse = pointerType.current === 'mouse'; pointerType.current = ''; setOpen(mouse ? true : !open); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault(); setOpen(true); focusOption(event.key === 'ArrowDown' ? 0 : others.length - 1);
        }
      }}>{symbols[currency]}<span className="language-chevron" aria-hidden="true">⌄</span></button>
    <div id={id} role="menu" tabIndex={-1} aria-label={label} className="language-dropdown currency-dropdown" hidden={!open}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { event.preventDefault(); setOpen(false); trigger.current?.focus(); }
        const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')];
        const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
        if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
          event.preventDefault();
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length;
          buttons[next]?.focus();
        }
      }}>
      {others.map((code) => <button type="button" role="menuitem" key={code} data-currency={code}
        aria-label={code} title={`${currencyNames[code]} (${code})`}
        onClick={(event) => { setCurrency(code); setOpen(false); if (event.detail === 0) trigger.current?.focus(); }}>
        {symbols[code]}
      </button>)}
    </div>
  </div>;
}
