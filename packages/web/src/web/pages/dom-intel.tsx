import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Focus, MousePointer2, Video } from 'lucide-react';
import { Link } from 'wouter';
import { useLanguage } from '../components/language';
import { Eyebrow, Mark } from '../components/studio';
import { domIntelCopy, domIntelPath } from '../lib/dom-intel-copy';

const modeIcons = [Focus, MousePointer2, Video];

export function DomIntelTeaser() {
  const { language } = useLanguage();
  const copy = domIntelCopy[language];
  return <section className="container" aria-labelledby="dom-intel-teaser-title">
    <div className="dom-intel-teaser">
      <div><Eyebrow>{copy.listing}</Eyebrow><h2 id="dom-intel-teaser-title">DOM Intel<span>.</span></h2><p>{copy.tagline}</p></div>
      <Link className="text-link" href={domIntelPath}>{copy.explore}<ArrowUpRight aria-hidden="true" size={16} /></Link>
    </div>
  </section>;
}

export default function DomIntel() {
  const { language, t } = useLanguage();
  const copy = domIntelCopy[language];
  return <div className="dom-intel-page">
    <section className="container dom-intel-hero" aria-labelledby="dom-intel-title">
      <div>
        <div className="dom-intel-crumb"><Link to="/ai-toolkit">{t('Apps & automations')}</Link><span aria-hidden="true">/</span><span>DOM Intel</span></div>
        <Eyebrow>{copy.listing}</Eyebrow>
        <h1 id="dom-intel-title">DOM Intel<span>.</span></h1>
        <p className="dom-intel-tagline">{copy.tagline}</p>
        <p className="dom-intel-lead">{copy.lead}</p>
        <div className="runable-actions">
          <a className="button" href="#guide">{copy.guide}<ArrowDown aria-hidden="true" size={16} /></a>
          <a className="text-link" href="#access">{copy.access}<ArrowRight aria-hidden="true" size={16} /></a>
        </div>
      </div>
      <figure className="dom-intel-figure">
        <div className="dom-intel-figure-head"><Mark /><span>{copy.sample}</span><Braces aria-hidden="true" size={18} /></div>
        <div className="dom-intel-capture" aria-hidden="true">
          <span>{copy.capture}</span>
          <div className="dom-intel-wire"><Focus size={19} /><div /><div /><div /></div>
        </div>
        <div className="dom-intel-export">
          <div><span>{copy.output}</span><span>.md</span></div>
          <pre><code><b>{'## Feature card'}</b>{'\n- Layout: vertical stack\n- Spacing: 24 px\n- Accent: #B8F2D9'}</code></pre>
        </div>
        <figcaption>{copy.sampleText}</figcaption>
      </figure>
    </section>
    <section className="container dom-intel-modes" aria-labelledby="dom-intel-modes-title">
      <h2 id="dom-intel-modes-title">{copy.heading}</h2>
      <div className="dom-intel-mode-grid">
        {copy.modes.map(([name, detail], i) => {
          const Icon = modeIcons[i]!;
          return <article key={name}><Icon size={22} strokeWidth={1.6} aria-hidden="true" /><h3>{name}</h3><p>{detail}</p></article>;
        })}
      </div>
    </section>
    <section id="guide" className="container dom-intel-guide" aria-labelledby="dom-intel-guide-title">
      <div><Eyebrow>{copy.guide}</Eyebrow><h2 id="dom-intel-guide-title">{copy.guideTitle}</h2><p>{copy.formats}</p></div>
      <ol>{copy.steps.map(([name, detail], i) => <li key={name}><span aria-hidden="true">0{i + 1}</span><div><h3>{name}</h3><p>{detail}</p></div></li>)}</ol>
    </section>
    <section id="access" className="container dom-intel-access" aria-labelledby="dom-intel-access-title">
      <div><h2 id="dom-intel-access-title">{copy.closing}</h2><p>{copy.closingText}</p></div>
      <a className="button" href={`mailto:info@moodiac.com?subject=${encodeURIComponent(copy.subject)}`}>{copy.access}<ArrowUpRight aria-hidden="true" size={17} /></a>
    </section>
  </div>;
}
