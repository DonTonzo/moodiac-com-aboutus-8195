import { ratesDateLabel } from '../lib/currency';
import { Link } from 'wouter';
import { useLanguage } from '../components/language';
import { ArrowUpRight, ButtonLink, ClosingCTA, Eyebrow, Money } from '../components/studio';
import { getService, services, serviceTerms } from '../lib/services';
import { ServiceTable } from '../components/service-table';
import { CreativeServices } from './creative';

export function ServiceDirectory({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  return <section className="service-directory container section" aria-labelledby="service-directory-title">
    <div className="section-heading"><div><Eyebrow>{t('Pick the next right move')}</Eyebrow><h2 id="service-directory-title">{t('More useful services.')}<br /><em>{t('Less unnecessary stuff.')}</em></h2></div><p>{t('Website working fine? Keep it. Choose the branding, content or marketing help you actually need.')}</p></div>
    <div className="service-index">{services.filter((_, index) => !compact || [2,4,6,7].includes(index)).map((service, index) => <Link className="service-index-row" key={service.slug} href={`/services/${service.slug}`}>
      <span className="service-index-number">{String(index + 1).padStart(2,'0')}</span><div><h3>{t(service.title)}</h3><p>{t(service.hook)}</p></div><span className="service-index-price">{t('From')} <Money amount={Math.min(...service.offers.map(offer => offer.price))} /></span><ArrowUpRight aria-hidden="true" size={22} />
    </Link>)}</div>
    {compact && <ButtonLink to="/services">{t('Explore all services & starting prices')}</ButtonLink>}
  </section>;
}

export function ServicesHub() {
  const { t } = useLanguage();
  return <><section className="page-hero container"><Eyebrow>{t('Branding, websites, content & marketing')}</Eyebrow><h1>{t('Good ideas.')}<br /><em>{t('Properly directed.')}</em></h1><p>{t('A creative partner for small businesses across the UK, USA, DACH, Greece and beyond. Human thinking, AI-assisted making, clear deliverables. No mystery menu.')}</p><ButtonLink>{t('Build your project brief')}</ButtonLink></section><ServiceTable /><CreativeServices /><section className="service-ground-rules container section"><Eyebrow>{t('The useful small print')}</Eyebrow><h2>{t('Clear scope. No plot twists.')}</h2><p>{t(serviceTerms.human)}</p><p>{t(serviceTerms.process)}</p><p>{t(serviceTerms.production)}</p><p><Link className="text-link" href="/websites">{t('Compare the unchanged website & brand starter packages')}<ArrowUpRight size={16} /></Link></p></section><ClosingCTA /></>;
}

export function ServicePage({ slug }: { slug: string }) {
  const { t, language } = useLanguage();
  const service = getService(slug);
  if (!service) return <section className="page-hero container"><h1>{t('Wrong turn.')}</h1><ButtonLink to="/services">{t('All services')}</ButtonLink></section>;
  return <>
    <section className="service-hero container">
      <nav aria-label={t('Breadcrumb')} className="service-breadcrumb"><Link href="/">{t('Home')}</Link><span>/</span><Link href="/services">{t('All services')}</Link><span>/</span><span>{t(service.title)}</span></nav>
      <Eyebrow>{t('Human-directed creative services')}</Eyebrow><h1>{t(service.title)}</h1><p className="service-hook"><em>{t(service.hook)}</em></p><p className="service-lead">{t(service.intro)}</p><ButtonLink to={`/start?service=${encodeURIComponent(service.offers[0]!.name)}`}>{t('Discuss this service')}</ButtonLink>
    </section>
    <section className="service-fit container section"><div><Eyebrow>{t('Is this your next move?')}</Eyebrow><h2>{t('For the right brief.')}<br /><em>{t('Not every brief.')}</em></h2></div><p>{t(service.audience)}</p></section>
    <section className="service-offers container section" aria-labelledby="offer-title"><div className="section-heading"><div><Eyebrow>{t('Starting prices & agreed deliverables')}</Eyebrow><h2 id="offer-title">{t('What you get.')}<br />{t('What you don’t.')}</h2></div><p>{t('Choose a starting scope. We confirm the final proposal before work begins.')}</p></div>
      {service.offers.map((offer, index) => <article className="service-offer" key={offer.name}><div className="service-offer-heading"><span className="mini-label">{String(index+1).padStart(2,'0')} / {t(offer.monthly ? 'Monthly service' : 'One-off project')}</span><h3>{t(offer.name)}</h3><div className="service-offer-price"><span>{t('From')}</span> <Money amount={offer.price}/><small>{t(offer.monthly ? 'per month' : 'one-time')}</small></div><ButtonLink to={`/start?service=${encodeURIComponent(offer.name)}`}>{t('Add to my brief')}</ButtonLink></div><div className="service-offer-scope"><h4>{t('Included at this starting scope')}</h4><p>{t(offer.scope)}</p><h4>{t('Separate or not included')}</h4><p>{t(offer.excludes)}</p></div></article>)}
      <p className="service-price-note small">{t(serviceTerms.prices, { date: ratesDateLabel(language) })}</p>
    </section>
    <section className="service-process container section"><div><Eyebrow>{t('The process')}</Eyebrow><h2>{t('Brief. Direction.')}<br /><em>{t('Then the good stuff.')}</em></h2></div><ol>{service.approach.map((step,index)=><li key={step}><span>{String(index+1).padStart(2,'0')}</span><p>{t(step)}</p></li>)}</ol></section>
    <section className="service-proof container"><div><Eyebrow>{t('See the thinking in the work')}</Eyebrow><h2>{t('Real projects.')}<br />{t('Clearly labeled concepts.')}</h2><p>{t('Explore our selected identity and website projects alongside creative concepts. The work shows the visual approach—not a promise of identical business results.')}</p><Link href="/work" className="text-link">{t('Explore selected work')}<ArrowUpRight size={16}/></Link></div><Link href="/work" aria-label={t('Explore selected work')}><img src="/images/projects/altmann-cover-approved.webp" alt={t('{name} — portfolio cover', { name: 'Peter-Paul Altmann' })} loading="lazy" width="1536" height="1024" /></Link></section>
    <section className="service-faq narrow section"><Eyebrow>{t('Good questions')}</Eyebrow><h2>{t('Before you ask. Or book.')}</h2>{service.faq.map(([question,answer])=><details key={question}><summary>{t(question)}<span aria-hidden="true">+</span></summary><p>{t(answer)}</p></details>)}</section>
    <section className="service-ground-rules container"><p className="small">{t(serviceTerms.process)}</p>{service.slug==='content-production'&&<p className="small">{t(serviceTerms.production)}</p>}<p className="small">{t(serviceTerms.human)}</p></section>
    <section className="service-related container section"><Eyebrow>{t('Useful next steps')}</Eyebrow><h2>{t('Better together. Only if needed.')}</h2><div>{service.related.map(slug=>{const next=getService(slug)!;return <Link key={slug} href={`/services/${slug}`}><span>{t(next.title)}</span><ArrowUpRight size={20}/></Link>;})}</div></section><ClosingCTA />
  </>;
}