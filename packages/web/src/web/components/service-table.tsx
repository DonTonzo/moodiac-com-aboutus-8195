import { ratesDateLabel } from '../lib/currency';
import { Link } from 'wouter';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './language';
import { Eyebrow, useCurrency } from './studio';
import { starterPackages } from './packages';
import { monthly as aiMonthly, oneTime as aiOneTime } from './ai-services';
import { services, serviceTerms } from '../lib/services';

type Row = { name: string; href: string; option: string; included: string; bestFor: string; eur: number; period?: string };

const bestFor: Record<string, string> = {
  'Website': 'Freelancers, coaches and local shops',
  'Brand Kickstart': 'Start-ups and side projects launching now',
  'Full Brand Launch': 'New businesses that want to look established',
  'Website revamp': 'Sites that look older than the business',
  'Landing page': 'Launches, campaigns and single offers',
  'Monthly care': 'Every website that is live',
  'Annual care': 'Owners who prefer one bill a year',
  'Brand kit': 'Businesses whose website already works',
  'Brand book': 'Teams that need consistent output',
  'Brand bundle': 'Growing brands with many touchpoints',
  'Complete brand makeover': 'Established businesses that outgrew their look',
  'Social profile revamp': 'Profiles that get visits but no follows',
  'Social templates + content plan': 'Owners who post themselves',
  'Ongoing social management': 'Busy owners with no time to post',
  'AI image content': 'Shops and brands needing fresh visuals',
  'AI short-video content': 'Brands growing on Reels and TikTok',
  'Outsourced photo/video initiation': 'Real shoots: products, people, places',
  'SEO audit': 'Sites that get little traffic',
  'On-page SEO optimization': 'Local services that want to be found',
  'Google Business Profile optimization': 'Restaurants, salons, practices and trades',
  'Brand messaging': 'Founders who struggle to explain what they do',
  'Website copywriting': 'Good-looking sites with weak words',
  'Content localization': 'Businesses selling in German, English or Greek',
  'Email/newsletter setup': 'Shops and creators with a mailing list',
  'Paid ads setup': 'Proven offers ready to scale',
  'Paid ads management': 'Businesses running ads every month',
  'Web app': 'Start-ups testing a product idea',
  'Mobile app': 'Ideas that live in people’s pockets',
  'Desktop app': 'Tools for teams and studios',
  'Pitch deck': 'Founders meeting investors or clients',
  'AI phone agent': 'Practices, salons and trades missing calls',
  'Workflow automation': 'Teams doing the same task every day',
  'Research report': 'Before you launch, price or pitch',
  'Spreadsheet or financial model': 'Business plans, budgets and funding rounds',
  'Social carousel': 'Brands that want saves and shares',
  'Voiceover or podcast': 'Explainers, ads and audio content',
  'Running automations': 'Owners who want work done overnight',
  'App care & updates': 'Every app that is live',
  'Monthly report': 'Owners who want numbers, not noise',
};

const offerRows = (slugs: string[]): Row[] =>
  services.filter((s) => slugs.includes(s.slug)).flatMap((s) =>
    s.offers.filter((o) => o.name !== 'Website').map((o) => ({
      name: o.name, href: `/services/${s.slug}`, option: o.name, included: o.scope, bestFor: bestFor[o.name] ?? '',
      eur: o.price, period: o.monthly ? '/ month' : undefined,
    })),
  );

const aiRows = (list: typeof aiOneTime | typeof aiMonthly, period?: string): Row[] =>
  list.map(([name, text, eur, option]) => ({ name, href: '/ai-toolkit', option, included: text, bestFor: bestFor[name], eur, period }));

function useGroups() {
  const { t } = useLanguage();
  const starters: Row[] = starterPackages.map((p) => ({
    name: p.name, href: '/websites', option: p.name, included: p.items.map((i) => t(i)).join(' · '), bestFor: bestFor[p.name], eur: p.price,
  }));
  const care: Row[] = [
    { name: 'Monthly care', href: '/websites', option: 'Monthly care', included: ['Text updates and image refreshes', 'Ongoing maintenance and support', 'Hosting funded from the monthly retainer'].map((i) => t(i)).join(' · '), bestFor: bestFor['Monthly care'], eur: 100, period: '/ month' },
    { name: 'Annual care', href: '/websites', option: 'Annual care', included: t('Annual package: all agreed costs included'), bestFor: bestFor['Annual care'], eur: 1000, period: '/ year' },
  ];
  return [
    ['Websites & starter packages', [...starters, ...offerRows(['website-design-redesign', 'landing-pages']), ...care]],
    ['Brand', offerRows(['brand-identity', 'brand-makeover'])],
    ['Social & content', offerRows(['social-profile-optimization', 'social-content-management', 'content-production'])],
    ['Visibility & growth', offerRows(['seo-local-seo', 'copywriting-localization', 'email-marketing', 'paid-advertising'])],
    ['Apps, AI & automation', [...aiRows(aiOneTime), ...aiRows(aiMonthly, '/ month')]],
  ] as const;
}

export function ServiceTable() {
  const { t, language } = useLanguage();
  const { price } = useCurrency();
  const groups = useGroups();
  return (
    <section className="service-table-section container section" aria-labelledby="service-table-title">
      <div className="section-heading">
        <div>
          <Eyebrow>{t('All services & fees')}</Eyebrow>
          <h2 id="service-table-title">{t('Find yourself.')}<br /><em>{t('Then the right price.')}</em></h2>
        </div>
        <p>{t('Every service, what you get and who it’s made for. Starting prices for the scope shown. Not sure? Ask for the free brand audit.')}</p>
      </div>
      {groups.map(([group, rows]) => (
        <div className="service-table-group" key={group}>
          <h3>{t(group)}</h3>
          <table className="service-table">
            <thead>
              <tr><th scope="col">{t('Service')}</th><th scope="col">{t('What’s included')}</th><th scope="col">{t('Best for')}</th><th scope="col">{t('From')}</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row"><Link href={r.href}>{t(r.name)}</Link></th>
                  <td data-label={t('What’s included')}>{t(r.included)}</td>
                  <td data-label={t('Best for')}>{t(r.bestFor)}</td>
                  <td className="service-table-price">
                    <b>{price(r.eur)}</b>{r.period && <small>{t(r.period)}</small>}
                    <Link href={`/start?service=${encodeURIComponent(r.option)}`} className="service-table-cta" aria-label={`${t('Start with')} ${t(r.name)}`}>{t('Start')}<ArrowUpRight size={13} aria-hidden="true" /></Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      <p className="service-price-note small">{t(serviceTerms.prices, { date: ratesDateLabel(language) })}</p>
    </section>
  );
}
