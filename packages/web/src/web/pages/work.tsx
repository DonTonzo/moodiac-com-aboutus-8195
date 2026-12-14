import { useLanguage } from '../components/language';
import { Portfolio } from '../components/portfolio';
import { ButtonLink, ClosingCTA, Eyebrow } from '../components/studio';

export default function Work() {
  const { t } = useLanguage();
  return (
    <>
      <section className="page-hero container work-hero">
        <Eyebrow>{t('Selected work')}</Eyebrow>
        <h1>{t('Different briefs.')}<br /><em>{t('Distinctive outcomes.')}</em></h1>
        <p>{t('Identity, websites and visual storytelling. Client projects and clearly labeled creative concepts—each with a character of its own.')}</p>
        <div className="work-intro-foot">
          <span>{t('Eight projects. Many ways to make an impression.')}</span>
          <ButtonLink to="/start">{t('Let’s create your next chapter')}</ButtonLink>
        </div>
      </section>
      <section id="selected-work" className="container work-gallery" aria-label={t('All portfolio projects')}>
        <Portfolio />
      </section>
      <ClosingCTA />
    </>
  );
}