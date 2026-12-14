import { Link } from 'wouter';
import { useLanguage } from '../components/language';
import { Eyebrow } from '../components/studio';
import { legal, legalBinding, legalNav, legalRoutes, legalUpdated, type LegalPage } from '../lib/legal';

function LegalView({ page }: { page: LegalPage }) {
  const { language } = useLanguage();
  const doc = legal[language][page];
  const nav = legalNav[language];
  return (
    <section className="page-hero container legal-page">
      <Eyebrow>{nav.label}</Eyebrow>
      <h1>{doc.title}</h1>
      <p>{doc.lead}</p>
      <nav className="legal-nav" aria-label={nav.label}>
        {(Object.keys(legalRoutes) as LegalPage[]).map((key) => (
          <Link key={key} href={legalRoutes[key]} className={key === page ? 'active' : ''} aria-current={key === page ? 'page' : undefined}>{nav[key]}</Link>
        ))}
      </nav>
      <div className="legal-body">
        {doc.sections.map((section) => (
          <section key={section.h} className="legal-section">
            <h2>{section.h}</h2>
            {section.p?.map((line) => <p key={line}>{line}</p>)}
            {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <p className="legal-meta">{legalUpdated[language]}{legalBinding[language] ? ` · ${legalBinding[language]}` : ''}</p>
      </div>
    </section>
  );
}

export const Imprint = () => <LegalView page="imprint" />;
export const Privacy = () => <LegalView page="privacy" />;
export const Terms = () => <LegalView page="terms" />;
