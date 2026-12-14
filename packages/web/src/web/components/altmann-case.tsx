import { useLanguage } from './language';
import { ArrowUpRight, Eyebrow } from './studio';

export function AltmannCase() {
  const { t } = useLanguage();
  return <>
    <figure className="altmann-feature">
      <a href="/images/projects/altmann-kit-feature.webp" target="_blank" rel="noopener noreferrer" aria-label={t('View Altmann identity full size')}>
        <img src="/images/projects/altmann-kit-feature.webp" alt={t('Peter-Paul Altmann identity across a black brand folio, brass-accented stationery and a cinematic portfolio screen')} width={1405} height={538} />
      </a>
    </figure>
    <div className="case-insights">
      <article><span>{t('01 / THE BRIEF')}</span><h4>{t('A person, not just a portfolio.')}</h4><p>{t('Bring film, photography and post-production into one recognizable personal presence.')}</p></article>
      <article><span>{t('02 / THE IDENTITY')}</span><h4>{t('Dark framing. Warm character.')}</h4><p>{t('A distinctive circular signature, deep black and warm brass give the work a confident visual rhythm.')}</p></article>
      <article><span>{t('03 / THE EXPERIENCE')}</span><h4>{t('Let the images do the talking.')}</h4><p>{t('A personal introduction, clear service lanes and image-led galleries connect the craft to the creator.')}</p></article>
    </div>
    <section className="case-brand-showcase" aria-labelledby="altmann-kit-title">
      <Eyebrow>{t('Identity in detail')}</Eyebrow>
      <h3 id="altmann-kit-title">{t('The character, made consistent.')}</h3>
      <div className="altmann-selected">
        <figure>
          <img src="/images/projects/altmann-kit-signature.webp" alt={t('Peter-Paul Rocks circular signature with brass and white lettering on black')} width={410} height={413} loading="lazy" />
          <figcaption>{t('The signature.')}</figcaption>
        </figure>
        <figure>
          <img src="/images/projects/altmann-kit-stationery.webp" alt={t('Black Peter-Paul Altmann notebook with a brass circular emblem and matching elastic band')} width={306} height={489} loading="lazy" />
          <figcaption>{t('Every detail, connected.')}</figcaption>
        </figure>
      </div>
    </section>
    <details className="case-archive">
      <summary>{t('Explore the complete brand kit')}</summary>
      <div className="case-images">{[1, 2, 3].map((number) => <figure key={number} className="altmann-full-board">
        <img src={`/images/projects/altmann-kit-board-${number}.webp`} alt={t('Peter-Paul Altmann complete brand kit — visual direction {number}', { number })} width={1536} height={1024} loading="lazy" />
        <figcaption><a className="text-link" href={`/images/projects/altmann-kit-board-${number}.webp`} target="_blank" rel="noopener noreferrer">{t('View full size')}<span className="sr-only">{t('(opens in a new tab)')}</span><ArrowUpRight size={16} /></a></figcaption>
      </figure>)}</div>
    </details>
    <details className="case-archive">
      <summary>{t('Explore the website')}</summary>
      <div className="case-images">{['altmann-home', 'altmann-about', 'altmann-film', 'altmann-portraits'].map((image, index) => <img key={image} src={`/images/projects/${image}.webp`} alt={t('Peter-Paul Altmann website — {view}', { view: t(['cinematic opening', 'personal introduction', 'film production', 'portrait gallery'][index]) })} loading="lazy" />)}</div>
    </details>
  </>;
}