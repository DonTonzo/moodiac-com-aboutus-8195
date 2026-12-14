import { type Needs, recommendPlan } from '../lib/plan-recommendation';
import { Money } from './studio';
import { useLanguage } from './language';

export function PlanCalculator({ services, needs, onChange }: { services: string[]; needs: Needs; onChange: (needs: Needs) => void }) {
  const { t } = useLanguage();
  const plan = recommendPlan(services, needs);
  const wantsWebsite = services.some(service=>['Website','Website revamp','Brand Kickstart','Full Brand Launch'].includes(service));
  const fields = [['identity', 'I need a logo and basic brand identity'], ['cards', 'I need business card design'], ['social', 'I need three social templates'], ['shop', 'I need an online shop'], ['custom', 'I need custom integrations or app features']] as const;
  return <section className="plan-calculator" aria-labelledby="calculator-title">
    <span className="mini-label">{t('Find your starting plan')}</span>
    <h3 id="calculator-title">{t('What does your project need?')}</h3>
    <p className="small muted">{t('Select your services above, then refine the scope. We recommend the smallest existing package that covers these needs.')}</p>
    {wantsWebsite && <><label htmlFor="plan-pages">{t('How many website pages?')}</label>
    <select id="plan-pages" value={needs.pages} onChange={(e) => onChange({ ...needs, pages: Number(e.target.value) })}>
      <option value={1}>{t('One page')}</option><option value={5}>{t('Two to five pages')}</option><option value={6}>{t('More than five pages')}</option>
    </select>
    <div className="calculator-checks">{fields.map(([key, label]) => <label key={key}><input type="checkbox" aria-label={t(label)} checked={needs[key]} onChange={(e) => onChange({ ...needs, [key]: e.target.checked })} /><span>{t(label)}</span></label>)}</div></>}
    <output className="plan-result" aria-live="polite">
      <span className="mini-label">{t('Recommended starting point')}</span>
      <h3>{t(plan.name ?? (plan.audit && !plan.extras.length && !plan.care ? 'Free brand audit' : 'Tailored proposal'))}</h3>
      {plan.amount !== null && <p className="calculator-price"><Money amount={plan.amount} /><span>{t('one-time base package')}</span></p>}
      {plan.name && <p className="small">{t(plan.name === 'Website' ? 'Use your existing identity and supplied content for up to five introduction pages.' : plan.name === 'Brand Kickstart' ? 'One page, one logo concept, colors, typography and favicon.' : 'Up to five pages, logo, mini guide, business card design and three social templates.')}</p>}
      {!!plan.extras.length && <><strong>{t('Custom quote required for:')}</strong><ul>{plan.extras.map((extra) => <li key={extra}>{t(extra)}</li>)}</ul></>}
      {!!plan.offerEstimates.length && <div className="offer-estimates"><strong>{t('Selected services: starting scopes, not a combined total')}</strong><ul>{plan.offerEstimates.map(offer=><li key={offer.name}><b>{t(offer.name)}</b> — {t('From')} <Money amount={offer.price} /> {offer.monthly&&t('per month')}<small>{t(offer.scope)}</small><small>{t(offer.excludes)}</small></li>)}</ul><p className="small">{t('We remove overlapping deliverables in the proposal. Selecting a bundle and its components does not mean you should pay twice.')}</p></div>}
      {plan.care && <p><strong>{t('Care is separate:')} </strong>{' '}{t(plan.care)} — {t(plan.care === 'Annual care' ? '€1,000 per year' : '€100 / $100 per month')}</p>}
      {plan.audit && <p>{t('Free 30-minute brand audit requested.')}</p>}
      <p className="small muted">{t('This is a starting recommendation, not a binding quote or a total including extras. Two revision rounds; scope, taxes and final terms confirmed in your proposal.')}</p>
    </output>
  </section>;
}