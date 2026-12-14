import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { translations } from '../lib/translations';
import { useLocation } from 'wouter';
import { serviceTranslations } from '../lib/service-translations';
import { portfolioTranslations } from '../lib/portfolio-translations';
import { runableTranslations } from '../lib/runable-translations';
import { trustTranslations } from '../lib/trust-translations';
import { toolboxTranslations } from '../lib/toolbox-translations';
import { aiServicesTranslations } from '../lib/ai-services-translations';
import { useCurrency } from './currency';

export type Language = 'en' | 'de' | 'el';
const normalize = (text: string) => text.replace(/\s+/g, ' ').trim();
const LanguageContext = createContext<{ language: Language; setLanguage: (lang: Language) => void; t: (text: string, values?: Record<string, string | number>) => string }>({ language: 'en', setLanguage: () => {}, t: (text) => text });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [path, navigate] = useLocation();
  const { localize } = useCurrency();
  const [language, updateLanguage] = useState<Language>(() => {
    const code = window.location.pathname.split('/')[1];
    if (code === 'en' || code === 'de' || code === 'el') return code;
    try { const stored = localStorage.getItem('moodiac-language'); return stored === 'de' || stored === 'el' ? stored : 'en'; } catch { return 'en'; }
  });
  useEffect(() => {
    const code = path.split('/')[1];
    if (code === 'en' || code === 'de' || code === 'el') updateLanguage(code);
    else navigate(`/${language}${path === '/' ? '' : path}${window.location.search}${window.location.hash}`, { replace: true });
  }, [path, language, navigate]);
  const setLanguage = (lang: Language) => {
    updateLanguage(lang);
    const route = window.location.pathname.replace(/^\/(en|de|el)(?=\/|$)/, '');
    navigate(`/${lang}${route === '/' ? '' : route}${window.location.search}${window.location.hash}`);
  };
  useEffect(() => {
    document.documentElement.lang = language;
    try { localStorage.setItem('moodiac-language', language); } catch { /* Restricted storage. */ }
  }, [language]);
  const t = (text: string, values?: Record<string, string | number>) => {
    let result = language === 'en' ? text : portfolioTranslations[language][normalize(text)] ?? trustTranslations[language][normalize(text)] ?? toolboxTranslations[language][normalize(text)]  ?? aiServicesTranslations[language][normalize(text)] ?? runableTranslations[language][normalize(text)] ?? serviceTranslations[language][normalize(text)] ?? translations[language][normalize(text)] ?? text;
    for (const [key, value] of Object.entries(values ?? {})) result = result.replaceAll(`{${key}}`, String(value));
    return localize(result);
  };
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
export function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pointerType = useRef('');
  const id = useId();
  const choices = ([['en', 'EN', 'English'], ['de', 'DE', 'Deutsch'], ['el', 'GR', 'Ελληνικά']] as const);
  const current = choices.find(([code]) => code === language)!;
  const others = choices.filter(([code]) => code !== language);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  const focusOption = (index: number) => requestAnimationFrame(() => {
    root.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')[index]?.focus();
  });
  return <div ref={root} className="language-switch"
    onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(true); }}
    onPointerLeave={(event) => { if (event.pointerType === 'mouse') setOpen(false); }}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpen(false); }}>
    <button ref={trigger} type="button" className="language-current" lang={language}
      aria-label={`${t('Language')}: ${current[2]}`} title={current[2]} aria-haspopup="menu"
      aria-expanded={open} aria-controls={id}
      onPointerDown={(event) => { pointerType.current = event.pointerType; }}
      onClick={() => {
        const mouse = pointerType.current === 'mouse';
        pointerType.current = '';
        setOpen(mouse ? true : !open);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault(); setOpen(true); focusOption(event.key === 'ArrowDown' ? 0 : others.length - 1);
        }
      }}>{current[1]}<span className="language-chevron" aria-hidden="true">⌄</span></button>
    <div id={id} role="menu" tabIndex={-1} aria-label={t('Language')} className="language-dropdown" hidden={!open}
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
      {others.map(([code, label, title]) => <button type="button" role="menuitem" key={code} lang={code}
        onClick={(event) => { setLanguage(code); setOpen(false); if (event.detail === 0) trigger.current?.focus(); }}>
        <span className="language-code">{label}</span><span>{title}</span>
      </button>)}
    </div>
  </div>;
}