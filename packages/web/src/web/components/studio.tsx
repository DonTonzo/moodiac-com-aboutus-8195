import { useLanguage } from './language';
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { useLocationProperty } from "wouter/use-browser-location";
import { ArrowUpRight, ArrowRight, Asterisk, Menu, X, ChevronDown, Plus, Minus, Check, Instagram, Facebook } from "lucide-react";
import { socialLinks } from "../lib/socials";
import { domIntelPath } from "../lib/dom-intel-copy";
import { ThemeToggle } from "./theme";
import { LanguageSwitch } from './language';
import { FooterContact } from './footer-contact';
import { Seo } from './seo';
import { CurrencySwitch } from './currency';

import { useCurrency } from './currency';
export { CurrencyProvider, useCurrency, Money } from './currency';
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`mark ${className}`}
      viewBox="0 0 148.92 82.38"
      fill="currentColor"
    >
      <path d="M148.92,68.35v14.03h-22.8c-7.75,0-14.03-6.28-14.03-14.03V0h22.8c7.75,0,14.03,6.28,14.03,14.03v54.32Z" />
      <path d="M100.69,68.35v14.03h-22.8c-7.75,0-14.03-6.28-14.03-14.03V0h22.8c7.75,0,14.03,6.28,14.03,14.03v54.32Z" />
      <path d="M38.43,0h-6.99c4.08,4.05,6.62,9.65,6.62,15.84,0,12.31-10.01,22.32-22.32,22.32-.04,0-.07,0-.11,0v30.19c0,7.75,6.28,14.03,14.03,14.03h22.8V14.03c0-7.75-6.28-14.03-14.03-14.03Z" />
      <circle cx="15.74" cy="15.84" r="15.74" />
    </svg>
  );
}
export function ButtonLink({
  children,
  to = "/start",
  light = false,
  className = "",
}: {
  children: ReactNode;
  to?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <Link href={to} className={`button ${light ? "light" : ""} ${className}`}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const [location] = useLocation();
  const [menu, setMenu] = useState(false);
  const hash = useLocationProperty(() => window.location.hash, () => "");
  useEffect(() => {
    setMenu(false);
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [location, hash]);
  const [sub, setSub] = useState(false);
  useEffect(() => setSub(false), [location]);
  const serviceLinks = [
    ["/services/website-design-redesign", "Websites"],
    ["/services#creative-services", "Creative studio"],
    ["/services/brand-identity", "Branding"],
    ["/services/social-content-management", "Social media"],
    ["/services/seo-local-seo", "SEO & local search"],
    ["/ai-toolkit", "Apps & automations"],
    ["/services", "All services"],
  ];
  const links = [
    ["/work", "Work"],
    ["/websites", "Pricing"],
    ["/about", "About us"],
  ];
  const [footerOpen, setFooterOpen] = useState(-1);
  const footerColumns: [string, [string, string][]][] = [
    ["Services", [
      ["/services/website-design-redesign", "Websites"],
      ["/services/brand-identity", "Branding"],
      ["/services/social-content-management", "Social media"],
      ["/services/content-production", "Photo & video"],
      ["/services/seo-local-seo", "SEO & local search"],
      ["/services", "All services & starting prices"],
    ]],
    ["Studio", [
      ["/work", "Work"],
      ["/about", "About us"],
      ["/ai-toolkit", "The AI tool we use"],
      [domIntelPath, "DOM Intel"],
    ]],
    ["Get started", [
      ["/start", "Start a project"],
      ["/websites", "Pricing"],
    ]],
  ];
  const servicesActive = location.startsWith('/services') || location === '/ai-toolkit' || location === domIntelPath;
  return (
    <>
      <Seo />
      <a className="skip-link" href="#main">{t("Skip to content")}</a>
      <header className="header container">
        <Link href="/" className="logo" aria-label={t("Moodiac home")}>
          <Mark />
          moodiac<span className="logo-dot">.</span>
        </Link>
        <nav aria-label={t("Main navigation")} className={`nav ${menu ? "open" : ""}`}>
          <div className={`nav-group ${sub ? "open" : ""}`} onMouseLeave={() => setSub(false)}>
            <button type="button" className={`nav-trigger ${servicesActive ? "active" : ""}`} aria-expanded={sub} aria-controls="nav-services" onClick={() => setSub(!sub)}>
              {t("Services")}<ChevronDown size={13} aria-hidden="true" />
            </button>
            <div className="nav-sub" id="nav-services">
              {serviceLinks.map(([href, label]) => (
                <Link key={href} href={href!} onClick={() => { setSub(false); setMenu(false); }} className={location === href ? "active" : ""}>{t(label)}</Link>
              ))}
            </div>
          </div>
          {links.map(([href, label]) => (
            <Link key={href} href={href!} onClick={() => setMenu(false)} className={location === href ? "active" : ""}>
              {t(label)}
            </Link>
          ))}
          <Link href="/start" className="nav-cta" onClick={() => setMenu(false)}>{t("Let’s talk")}<ArrowUpRight size={14} /></Link>
        </nav>
        <div className="header-right">
          <ThemeToggle />
          <LanguageSwitch />
          <CurrencySwitch label={t("Display currency")} />
          <Link className="header-cta" href="/start">{t("Let’s talk")}<ArrowUpRight size={14} />
          </Link>
          <button
            className="menu-button"
            aria-label={menu ? t("Close menu") : t("Open menu")}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer container">
        <FooterContact />
        <div className="footer-top">
          <Link href="/" className="logo">
            <Mark />{t("moodiac.")}</Link>
          <p>{t("Made for your business.")}<br />{t("Obsessed with the details.")}</p>
          <a className="contact-email" href="mailto:info@moodiac.com">{t("info@moodiac.com")}<ArrowUpRight size={15} />
          </a>
          <div className="footer-social" aria-label={t("Moodiac on social media")}>
            {socialLinks.map((social) => (
              <a key={social.name} href={social.url} target="_blank" rel="noopener me" aria-label={t("{name}: {handle} (opens in a new tab)", { name: social.name, handle: social.handle })}>
                {social.name === 'Instagram' ? <Instagram size={16} /> : <Facebook size={16} />}<span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-sitemap">
          {footerColumns.map(([title, items], index) => (
            <div key={title} className={`footer-col ${footerOpen === index ? "open" : ""}`}>
              <h2>
                <button type="button" aria-expanded={footerOpen === index} onClick={() => setFooterOpen(footerOpen === index ? -1 : index)}>
                  {t(title)}<Plus size={14} aria-hidden="true" />
                </button>
              </h2>
              <div className="footer-col-links">
                {items.map(([href, label]) => <Link key={href} href={href}>{t(label)}</Link>)}
              </div>
            </div>
          ))}
          <span className="footer-place">{t("Aschheim, Germany. Creating everywhere.")}</span>
        </div>
        <div className="giant-logo" aria-hidden="true">
          moodiac
          <span>
            <Mark />
          </span>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()}{t("Moodiac")}</span>
          <span>{t("A little mood. A lot of maniac.")}</span>
          <nav className="footer-legal" aria-label={t("Legal")}>
            <Link href="/imprint">{t("Imprint")}</Link>
            <Link href="/privacy">{t("Privacy")}</Link>
            <Link href="/terms">{t("Terms")}</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}

export function Dialog({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef(document.activeElement as HTMLElement);
  useEffect(() => {
    const previous = previousFocus.current;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.showModal();
    ref.current?.focus();
    const listener = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const els = ref.current?.querySelectorAll<HTMLElement>(
          'button, a[href], input, select, textarea, [tabindex="0"]',
        );
        if (!els?.length) return;
        const first = els[0],
          last = els[els.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first || document.activeElement === ref.current)
        ) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", listener);
      requestAnimationFrame(() => previous?.focus());
    };
  }, [onClose]);
  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-label={t(title)}
      className="dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className="dialog-head">
        <h2>{t(title)}</h2>
        <button aria-label={t("Close dialog")} className="icon-button" onClick={onClose}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}

export type ConceptKind = "moss" | "form" | "pulse";
export function Concept({ kind, compact = false }: { kind: ConceptKind; compact?: boolean }) {
  const { t } = useLanguage();
  return (
    <div className={`concept concept-${kind} ${compact ? "compact" : ""}`}>
      {kind === "moss" ? (
        <>
          <div className="concept-nav">
            <b>{t("moss & matter")}</b>
            <span>{t("Our story Shop ↗")}</span>
          </div>
          <div className="moss-content">
            <div>
              <span className="mini-label">{t("LESS, BUT BETTER.")}</span>
              <h3>{t("Good things.")}<br />
                <em>{t("Slowly made.")}</em>
              </h3>
              <p>{t("Everyday objects, made to stay.")}</p>
              <span className="mini-button">{t("Explore the collection ↗")}</span>
            </div>
            <img src="/images/ceramics.webp" alt={t("Warm minimalist ceramics on shelving")} />
          </div>
          <div className="moss-bottom">{t("Naturally considered. Thoughtfully crafted.")}</div>
        </>
      ) : kind === "form" ? (
        <>
          <div className="concept-nav">
            <b>{t("FORM")}<span>®</span>
            </b>
            <span>{t("Spaces Studio Contact ↗")}</span>
          </div>
          <div className="form-content">
            <h3>{t("Space to")}<br />
              <em>{t("feel different.")}</em>
            </h3>
            <img
              src="/images/architecture.webp"
              alt={t("Palm tree beside clean white modern architecture")}
            />
            <span className="mini-label">{t("ARCHITECTURE · INTERIORS · PURPOSE")}</span>
          </div>
        </>
      ) : (
        <>
          <div className="concept-nav">
            <b>{t("pulse®")}</b>
            <span>{t("Studio Classes Join us ↗")}</span>
          </div>
          <div className="pulse-content">
            <span className="mini-label">{t("YOUR ENERGY. YOUR WAY.")}</span>
            <h3>{t("MOVE")}<br />
              <em>{t("YOUR")}</em>
              <br />{t("MOOD.")}</h3>
            <div className="pulse-orbit">
              <Asterisk strokeWidth={1.5} />
            </div>
            <span className="mini-button">{t("Find your rhythm ↗")}</span>
          </div>
        </>
      )}
    </div>
  );
}

export function ConceptGallery({ full = false }: { full?: boolean }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<ConceptKind | null>(null);
  const names = { moss: "Moss & Matter", form: "Form Studio", pulse: "Pulse Movement" };
  return (
    <>
      <div className={`concept-gallery ${full ? "full" : ""}`}>
        {(["form", "moss", "pulse"] as ConceptKind[]).map((kind) => (
          <button
            key={kind}
            className={`concept-wrap wrap-${kind}`}
            onClick={() => setSelected(kind)}
            aria-label={t('Explore {name} design concept', { name: names[kind] })}
          >
            <Concept kind={kind} />
            <span className="concept-caption">
              {names[kind]}
              <span>{t("Design concept")}<ArrowUpRight size={14} />
              </span>
            </span>
          </button>
        ))}
      </div>
      {selected && (
        <Dialog title={names[selected]} onClose={() => setSelected(null)}>
          <div className="concept-detail">
            <Concept kind={selected} />
          </div>
          <div className="concept-description">
            <Eyebrow>{t("Independent concept study")}</Eyebrow>
            <p>
              {selected === "moss"
                ? t("Earthy colors, editorial product storytelling and tactile imagery for a considered homeware brand.")
                : selected === "form"
                  ? t("Quiet confidence, architectural imagery and expressive typography for an independent design practice.")
                  : t("High-energy typography and a vivid visual identity for a new movement studio.")}
            </p>
            <ButtonLink>{t("I want my own kind of this")}</ButtonLink>
          </div>
        </Dialog>
      )}
    </>
  );
}

export function ClosingCTA() {
  const { t } = useLanguage();
  return (
    <section className="closing container">
      <div className="closing-inner">
        <span className="closing-asterisk">
          <Mark />
        </span>
        <Eyebrow>{t("Your next chapter starts here")}</Eyebrow>
        <h2>{t("Big on ambition.")}<br />{t("Not on budget?")}</h2>
        <p>{t("You’re in the right place. Tell us what you have in mind.")}</p>
        <ButtonLink light>{t("Let’s make it happen")}</ButtonLink>
        <span className="closing-note">{t("No jargon. No pressure. Just a conversation.")}</span>
      </div>
    </section>
  );
}

export const faqs = [
  [
    "What do I get for €300 / $300?",
    "A custom-designed, responsive website of up to five pages to introduce you or your business. We agree the exact scope before starting. Shops, custom apps, advanced integrations and additional creative work are quoted separately.",
  ],
  [
    "Can my website really go live in 24 hours?",
    "It’s possible for an agreed, small website when all content and materials are supplied and approvals are ready. The clock starts only once everything has been submitted and agreed. More complex projects or incomplete materials need more time.",
  ],
  [
    "Is it “just an AI-generated website”?",
    "No. AI tools help us work efficiently, but we direct the design, tailor it to your business and check the result. We handle the tool juggling and prompt crafting, so you don’t have to.",
  ],
  [
    "What should I send you?",
    "An initial enquiry can start the conversation. Before work starts, we need a complete approved brief: your business, audience, goals, pivot point, expectations, content direction, pages, photos and other materials. We can create additional content within the agreed scope, but your brief is the starting point. Download the checklist on the enquiry page.",
  ],
  [
    "Do you only work with local clients?",
    "No. Calls, shared files and clear feedback rounds make location irrelevant. We work with clients anywhere, in English, German or Greek.",
  ],
  [
    "Can I launch my brand and website together?",
    "Yes. Brand Kickstart is €499 / $499 for a one-page website, one logo concept, colors and typography, plus a favicon. Full Brand Launch is €799 / $799 for up to five pages, a logo, mini brand guide, business card design and three social templates. Both include two revision rounds; ongoing care is separate.",
  ],
  [
    "How do payment and revisions work?",
    "Once your complete brief and scope are agreed, 50% is due to start. The remaining 50% is due after final approval against that agreed brief, before launch and final handover. Each starter package includes two consolidated revision rounds within scope. New directions or additional deliverables are quoted separately; taxes and final terms are confirmed in your proposal.",
  ],
  [
    "What does ongoing care include?",
    "The €100 / $100 monthly retainer covers maintenance, support, text updates, image refreshes and minor style or page-order adjustments within the agreed scope. Hosting is funded from the retainer, with platform and domain costs agreed for your project. New pages, extensive content, brand overhauls and advanced features are quoted separately.",
  ],
  [
    "Can I pay annually?",
    "Yes. The annual option is €1,000, with all costs included under the agreed package. That’s {save} less than twelve monthly payments.",
  ],
  [
    "What happens if a payment is late or missed?",
    "The website may go offline if a retainer payment is late or missed. Payment dates, the suspension process and restoration terms will be set out in your agreement before launch.",
  ],
  [
    "Can you help with branding or something else?",
    "Absolutely. Identity and brand guidelines, website copy, social content, print, merchandise, 3D visualization, apps and UI/UX are all part of the creative studio. Tell us what you need and we’ll tailor a proposal. Production, printing and campaign costs are agreed separately.",
  ],
];
export function FAQ() {
  const { t } = useLanguage();
  const { saving } = useCurrency();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="faq section narrow">
      <Eyebrow>{t("A few things you might be wondering")}</Eyebrow>
      <h2>{t("Good questions.")}<br />{t("Straight answers.")}</h2>
      <div className="faq-list">
        {faqs.map(([q, a], i) => (
          <div className={`faq-item ${open === i ? "expanded" : ""}`} key={q}>
            <h3>
              <button
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                {t(q)}
                {open === i ? <Minus size={18} /> : <Plus size={18} />}
              </button>
            </h3>
            <div id={`faq-${i}`} hidden={open !== i}>
              <p>{t(a, { save: saving })}</p>
            </div>
          </div>
        ))}
      </div>
      <Link href="/start" className="text-link">{t("Something else on your mind? Ask us")}<ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
export function TickList({ items }: { items: string[] }) {
  const { t } = useLanguage();
  return (
    <ul className="tick-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={16} />
          {t(item)}
        </li>
      ))}
    </ul>
  );
}
export { ArrowRight, ArrowUpRight };
