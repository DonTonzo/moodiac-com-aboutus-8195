import { ratesDateLabel } from '../lib/currency';
import { Link } from 'wouter';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './language';
import { Eyebrow, useCurrency } from './studio';
import { serviceTerms } from '../lib/services';

// Approved price list (Nov 2026), EUR baseline. USD/GBP/CHF come from lib/currency.ts (rounded up to the next 10).
// Items overlapping existing services (ads, email, image/video content, social management) keep their existing prices.
export const aiServiceOptions = ['Web, mobile or desktop app', 'Presentation or report', 'AI agent or automation', 'Content piece'] as const;

export const oneTime = [
  ['Web app', 'Login, database, payments. Built to grow.', 450, 'Web, mobile or desktop app'],
  ['Mobile app', 'iOS and Android from one codebase.', 600, 'Web, mobile or desktop app'],
  ['Desktop app', 'Windows and macOS, installable.', 450, 'Web, mobile or desktop app'],
  ['Pitch deck', 'A presentation people remember. Editable.', 100, 'Presentation or report'],
  ['AI phone agent', 'Answers, qualifies and books. Day and night.', 100, 'AI agent or automation'],
  ['Workflow automation', 'The boring, repeating tasks, done for you.', 100, 'AI agent or automation'],
  ['Research report', 'Market, competitors, audience. Clear and sourced.', 50, 'Presentation or report'],
  ['Spreadsheet or financial model', 'Formulas, charts, a plan you can trust.', 50, 'Presentation or report'],
  ['Social carousel', 'One swipeable story that earns saves.', 50, 'Content piece'],
  ['Voiceover or podcast', 'Your script, a natural voice, ready to publish.', 50, 'Content piece'],
] as const;

export const monthly = [
  ['Running automations', 'Daily agents that research, report and follow up.', 100, 'AI agent or automation'],
  ['App care & updates', 'Fixes, small features, peace of mind.', 70, 'Web, mobile or desktop app'],
  ['Monthly report', 'What happened, what it means, what’s next.', 50, 'Presentation or report'],
] as const;

function Row({ item, period }: { item: readonly [string, string, number, string]; period?: string }) {
  const { t } = useLanguage();
  const { price } = useCurrency();
  const [name, text, eur, option] = item;
  return (
    <li>
      <Link className="ai-service" href={`/start?service=${encodeURIComponent(option)}`}>
        <span><b>{t(name)}</b><small>{t(text)}</small></span>
        <span className="ai-service-price">{t('From')} {price(eur)}{period && <small>{t(period)}</small>}</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </li>
  );
}

export function AiServices() {
  const { t, language } = useLanguage();
  return (
    <section className="ai-services section container" aria-labelledby="ai-services-heading">
      <div className="section-heading">
        <div>
          <Eyebrow>{t('Done for you, with AI')}</Eyebrow>
          <h2 id="ai-services-heading">{t('Premium work.')}<br /><em>{t('Fair prices.')}</em></h2>
        </div>
        <p>{t('Apps, decks, agents and content, directed by people who know what good looks like. Fast, polished, reliable.')}</p>
      </div>
      <div className="ai-services-grid">
        <div>
          <h3 className="mini-label">{t('One-time')}</h3>
          <ul>{oneTime.map((item) => <Row key={item[0]} item={item} />)}</ul>
        </div>
        <div>
          <h3 className="mini-label">{t('Monthly')}</h3>
          <ul>{monthly.map((item) => <Row key={item[0]} item={item} period="/ month" />)}</ul>
          <div className="ai-services-why">
            <b>{t('Why so affordable?')}</b>
            <p>{t('We know our tools, so we work fast. You pay for our hours and the tools a project needs, like extra credits or hardware for heavy CGI. Not for fancy cars.')}</p>
            <b>{t('No budget?')}</b>
            <p>{t('Got a great idea and nothing to spend? Write to us anyway. We’ll find a way. We’re obsessed with making things.')}</p>
            <Link href="/start?service=Something%20else" className="text-link">{t('Tell us your idea')}<ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </div>
      <p className="service-price-note small">{t(serviceTerms.prices, { date: ratesDateLabel(language) })}</p>
    </section>
  );
}
