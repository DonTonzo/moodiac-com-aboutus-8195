import { useLanguage } from '../components/language';
import { ButtonLink, Eyebrow } from '../components/studio';

const services = [
  [
    "Graphic & visual design",
    "Graphic & visual design",
    "From your first announcement to your next big campaign, visuals that bring your message to life.",
    ["Campaign visuals", "Social assets", "Digital graphics", "Art direction"],
  ],
  [
    "Print design",
    "Print & tangible things",
    "Bring your identity into the things people keep, carry and read. From business cards to menus, catalogues and packaging, we design for the format and the information it needs to communicate.",
    ["Business cards", "Brochures & flyers", "Menus & catalogues", "Packaging"],
  ],
  [
    "Apps & UI/UX",
    "Apps & UI/UX",
    "Interfaces that feel natural and experiences designed around the people who use them.",
    ["Interface design", "User experience", "App concepts", "Interactive prototypes"],
  ],
  [
    "3D & CGI",
    "3D & CGI",
    "Show form, materials and space before production. Product visualization, architectural rendering and interactive models make a concept easier to explore, explain and refine.",
    ["Product visualization", "Architectural renders", "Virtual tours", "Interactive models"],
  ],
  [
    "Merchandise",
    "Merchandise",
    "Custom-designed company merch, crafted to enhance team spirit and brand visibility. Make something your team—and your customers—will love to use.",
    ["Company merch", "Team apparel", "Branded accessories", "Promotional products"],
  ],
] as const;
export function CreativeServices() {
  const { t } = useLanguage();
  return <section id="creative-services" className="service-faq narrow section creative-services-extra">
    <Eyebrow>{t('The creative studio')}</Eyebrow>
    <h2>{t('Custom creative projects')}</h2>
    <p>{t('These projects are quoted individually. Tell us what you have in mind.')}</p>
    {services.map(([query, title, body, tags]) => <details key={query}>
      <summary>{t(title)}<span aria-hidden="true">+</span></summary>
      <p>{t(body)}</p>
      <ul>{tags.map(tag => <li key={tag}>{t(tag)}</li>)}</ul>
      <ButtonLink to={`/start?service=${encodeURIComponent(query)}`}>{t('Discuss this service')}</ButtonLink>
    </details>)}
  </section>;
}
