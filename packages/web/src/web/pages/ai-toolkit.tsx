import { useState } from 'react';
import { Link } from 'wouter';
import { Check, Minus, Plus, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../components/language';
import { ButtonLink, Eyebrow } from '../components/studio';
import { RunableDisclosure, RunableLink, RunableQr } from '../components/runable-referral';
import { Toolbox } from '../components/toolbox';
import { DomIntelTeaser } from './dom-intel';
import { AiServices } from '../components/ai-services';
import { runableEquation, runableFaqs, runableJobs, runablePlans, runableStack } from '../lib/runable';
import { socialPath } from '../lib/social-route';

const socialCopy = {
  en: ['Plan, review, and hand off social content.', 'Open Moodiac Social'],
  de: ['Social-Media-Inhalte planen, prüfen und übergeben.', 'Moodiac Social öffnen'],
  el: ['Σχεδίασε, έλεγξε και παρέδωσε περιεχόμενο για τα social media.', 'Άνοιξε το Moodiac Social'],
} as const;

export default function AiToolkit() {
  const { language, t } = useLanguage();
  const [socialSummary, socialAction] = socialCopy[language];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="runable-page">
      <section className="runable-hero container">
        <div>
          <Eyebrow>{t('The AI engine behind Moodiac')}</Eyebrow>
          <h1>{t('One AI agent.')}<br /><em>{t('Your whole to-do list.')}</em></h1>
          <p>{t('Websites, slides, research, content and ads. Tell Runable what you need in plain words, or let us run the project for you.')}</p>
          <div className="runable-actions">
            <RunableLink>{t('Start free with Runable')}</RunableLink>
            <Link href="/start" className="text-link">{t('Rather have it done for you?')}<ArrowUpRight size={15} /></Link>
          </div>
          <RunableDisclosure />
        </div>
        <div className="runable-hero-card">
          <span className="mini-label">{t('THE OFFER')}</span>
          <b className="runable-zero">$0</b>
          <span>{t('to start. 1,500 credits every day.')}</span>
          <RunableQr compact />
        </div>
      </section>

      <section className="container mb-4" aria-labelledby="moodiac-social-teaser-title">
        <div className="dom-intel-teaser">
          <div>
            <h2 id="moodiac-social-teaser-title">Moodiac Social<span aria-hidden="true">.</span></h2>
            <p>{socialSummary}</p>
          </div>
          <a className="text-link" href={socialPath}>{socialAction}<ArrowUpRight aria-hidden="true" size={16} /></a>
        </div>
      </section>

      <DomIntelTeaser />

      <section className="runable-section container">
        <div className="runable-head">
          <Eyebrow>{t('Why it’s a no-brainer')}</Eyebrow>
          <h2>{t('More value.')}<br /><em>{t('Less of everything else.')}</em></h2>
          <p>{t('Value is the outcome you want and the odds of getting it—divided by the time and effort it costs. Runable moves all four in your favour.')}</p>
        </div>
        <div className="runable-equation">
          {runableEquation.map(([label, title, text], i) => (
            <article key={label}>
              <span>{String(i + 1).padStart(2, '0')} / {t(label)}</span>
              <h3>{t(title)}</h3>
              <p>{t(text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="runable-section runable-stack container">
        <div className="runable-head">
          <Eyebrow>{t('What you get')}</Eyebrow>
          <h2>{t('Ten tools.')}<br /><em>{t('One agent.')}</em></h2>
          <p>{t('Why one agent beats ten apps: the research knows the brief, the website knows the brand, and the follow-up knows the lead. Nothing gets lost between tools.')}</p>
          <div className="runable-stack-price">
            <span className="mini-label">{t('THE PRICE OF THE STACK')}</span>
            <b>{t('From $0.')}</b>
            <span>{t('One login. One bill—if you ever need one.')}</span>
          </div>
        </div>
        <ul className="runable-stack-list">
          {runableStack.map(([title, text]) => (
            <li key={title}><Check size={16} aria-hidden="true" /><div><b>{t(title)}</b><span>{t(text)}</span></div></li>
          ))}
        </ul>
      </section>

      <section className="runable-section container">
        <div className="runable-head">
          <Eyebrow>{t('For business owners')}</Eyebrow>
          <h2>{t('Hand over the work')}<br /><em>{t('after closing time.')}</em></h2>
        </div>
        <div className="runable-jobs">
          {runableJobs.map(([title, text], i) => (
            <article key={title}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t(title)}</h3><p>{t(text)}</p></article>
          ))}
        </div>
        <p className="runable-source">{t('Examples from Runable’s published small-business use cases.')}</p>
      </section>

      <section className="runable-section container">
        <div className="runable-head">
          <Eyebrow>{t('The offer')}</Eyebrow>
          <h2>{t('Start at $0.')}<br /><em>{t('Upgrade when it pays for itself.')}</em></h2>
        </div>
        <div className="runable-plans">
          {runablePlans.map((plan) => (
            <article key={plan.name} className={plan.badge ? 'featured' : ''}>
              {plan.badge && <span className="runable-badge">{t(plan.badge)}</span>}
              <h3>{plan.name}</h3>
              <div className="runable-plan-price"><b>{plan.price}</b><span>{t(plan.period)}</span></div>
              <strong>{t(plan.credits)}</strong>
              <p>{t(plan.detail)}</p>
            </article>
          ))}
        </div>
        <div className="runable-plan-foot">
          <RunableLink>{t('Claim your free plan')}</RunableLink>
          <p className="runable-source">{t('Plans and credits as listed on runable.com on 14 November 2026. Prices and limited-time offers can change; check the current terms before you buy.')}</p>
        </div>
      </section>

      <Toolbox />
      <AiServices />

      <section className="runable-section container">
        <div className="runable-head centered">
          <Eyebrow>{t('Your call')}</Eyebrow>
          <h2>{t('Do it yourself.')}<br /><em>{t('Or have it done.')}</em></h2>
          <p>{t('Same engine. The difference is who’s driving.')}</p>
        </div>
        <div className="runable-ladder">
          <article>
            <span className="mini-label">{t('DO IT YOURSELF')}</span>
            <h3>{t('Runable, free')}</h3>
            <p>{t('You have the time and a clear idea. Start on the free plan and build.')}</p>
            <RunableLink className="text-link">{t('Start free')}</RunableLink>
          </article>
          <article>
            <span className="mini-label">{t('GET A DIRECTION FIRST')}</span>
            <h3>{t('Free brand audit')}</h3>
            <p>{t('30 minutes with us. We look at your brand and tell you what to build first—with or without us.')}</p>
            <Link href="/start?service=Free%20brand%20audit" className="text-link">{t('Request your free brand audit')}<ArrowUpRight size={15} /></Link>
          </article>
          <article className="featured">
            <span className="mini-label">{t('HAVE IT DONE FOR YOU')}</span>
            <h3>{t('Moodiac')}</h3>
            <p>{t('Strategy, taste and checking included. We direct the tools; you get the result.')}</p>
            <ButtonLink light>{t('Start a project')}</ButtonLink>
          </article>
        </div>
      </section>

      <section className="faq section narrow runable-faq">
        <Eyebrow>{t('Before you start')}</Eyebrow>
        <h2>{t('Good questions.')}<br />{t('Straight answers.')}</h2>
        <div className="faq-list">
          {runableFaqs.map(([q, a], i) => (
            <div className={`faq-item ${open === i ? 'expanded' : ''}`} key={q}>
              <h3>
                <button aria-expanded={open === i} aria-controls={`runable-faq-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  {t(q)}
                  {open === i ? <Minus size={18} /> : <Plus size={18} />}
                </button>
              </h3>
              <div id={`runable-faq-${i}`} hidden={open !== i}><p>{t(a)}</p></div>
            </div>
          ))}
        </div>
        <RunableDisclosure />
      </section>
    </div>
  );
}
