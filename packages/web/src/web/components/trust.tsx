import { useLanguage } from './language';
import { Eyebrow, ButtonLink } from './studio';

const clients = [
  ['tonzobeast', 'tonzobeast', 219],
  ['Peter-Paul Rocks', 'peter-paul-rocks', 160],
  ['causeiamworthit', 'causeiamworthit', 208],
  ['Gemüse Gutekunst', 'gutekunst', 350],
  ['The Burger Rules', 'the-burger-rules', 224],
  ['Bavarian Bachata Congress', 'bavarian-bachata-congress', 229],
  ['eta motors', 'eta-motors', 196],
  ['hg medical', 'hg-medical', 480],
  ['Natural Recovery', 'natural-recovery', 139],
] as const;

export function ClientLogos() {
  const { t } = useLanguage();
  return (
    <section className="client-logos container" aria-labelledby="client-logos-heading">
      <h2 id="client-logos-heading" className="mini-label">{t('Trusted by')}</h2>
      <ul>
        {clients.map(([name, file, width]) => (
          <li key={file}>
            <img
              className="client-logo"
              src={`/images/clients/${file}.webp`}
              alt={t('{name} logo', { name })}
              width={width}
              height={160}
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

const milestones = [
  ['2005', 'The name', 'Moodiac is born during design studies in Munich.'],
  ['2007', 'First worlds', 'A whiskey label, a space hotel and four concept cars, all rendered in 3ds Max.'],
  ['2009–10', 'Agency years', 'At Munique Creative Studios, contributing to projects for BMW and Völkl.'],
  ['2010', 'Independent', 'Gemüse Gutekunst: identity, website and booklet. The site still tells their story today.'],
  ['2011–16', 'CGI for Siller', 'Five years of photorealistic renderings for luxury staircases from South Tyrol.'],
  ['2022', 'The restart', 'Moodiac returns. Alex joins, and AI joins the toolbox.'],
  ['Today', 'moodiac.com', 'A small studio, AI-assisted and human-directed, for people building something of their own.'],
] as const;

const archive = [
  ['moodiac-concept-car-2007', 'Concept car, 2007', 'Moodiac concept car rendered in 3D in 2007, a silver coupé with a panoramic roof on a desert road', 1200, 600],
  ['siller-cgi-spiral', 'CGI for Siller', 'Photorealistic rendering of a spiral staircase with golden steps, seen from above', 1200, 675],
  ['gutekunst-2010', 'Gutekunst, 2010', 'Gemüse Gutekunst website from 2010 with the heritage logo over fresh produce', 1200, 576],
] as const;

export function MoodiacTimeline() {
  const { t } = useLanguage();
  return (
    <section className="moodiac-timeline section container" aria-labelledby="timeline-heading">
      <div className="section-heading">
        <div>
          <Eyebrow>{t('Since 2005')}</Eyebrow>
          <h2 id="timeline-heading">{t('Twenty years.')}<br />{t('One obsession.')}</h2>
        </div>
        <p>{t('Moodiac began in a design student’s sketchbook. After agency years and independent work since 2010, the studio returned with the same eye for detail.')}</p>
      </div>
      <ol className="timeline-list">
        {milestones.map(([year, title, text]) => (
          <li key={year}>
            <span>{t(year)}</span>
            <b>{t(title)}</b>
            <p>{t(text)}</p>
          </li>
        ))}
      </ol>
      <div className="timeline-archive">
        {archive.map(([file, caption, alt, width, height]) => (
          <figure key={file}>
            <img src={`/images/archive/${file}.webp`} alt={t(alt)} width={width} height={height} loading="lazy" />
            <figcaption>{t(caption)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const team = [
  {
    name: 'Adonis Fourkiotis',
    role: 'Founder · Creative direction',
    bio: 'Born in Munich, trained at the Schwanthaler School of Arts, independent since 2010. Turns scattered ideas into brands that feel clear and look the part.',
    skills: 'Branding · Websites · 3D',
    image: 'adonis-fourkiotis',
    alt: 'Adonis Fourkiotis working on a laptop',
  },
  {
    name: 'Alex Tsiolakis',
    role: 'Partner · Strategy & quality',
    bio: 'Born in Berlin, educated in Athens. Eight years in customer support for a global company, rising to quality manager. Makes sure every step is clear, for you and your customers.',
    skills: 'Process · AI workflows · Quality',
    image: 'alex-tsiolakis',
    alt: 'Portrait of Alex Tsiolakis in a black turtleneck',
  },
] as const;

export function Team() {
  const { t } = useLanguage();
  return (
    <section className="team section container" aria-labelledby="team-heading">
      <div className="section-heading">
        <div>
          <Eyebrow>{t('Meet the Moodiacs')}</Eyebrow>
          <h2 id="team-heading">{t('Two people.')}<br />{t('One direct line.')}</h2>
        </div>
        <p>{t('No account managers, no hand-offs. You talk to the people doing the work.')}</p>
      </div>
      <div className="team-grid">
        {team.map((person) => (
          <article key={person.name}>
            <img src={`/images/team/${person.image}.webp`} alt={t(person.alt)} width={800} height={1000} loading="lazy" />
            <div>
              <h3>{person.name}</h3>
              <span className="team-role">{t(person.role)}</span>
              <p>{t(person.bio)}</p>
              <span className="team-skills">{t(person.skills)}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="team-cta"><ButtonLink>{t('Let’s talk about your business')}</ButtonLink></div>
    </section>
  );
}

const partners = [
  {
    name: 'Tonzobeast',
    label: 'Ongoing collaboration',
    text: 'We maintain the Tonzobeast website and manage its content, month after month.',
    url: 'https://www.tonzobeast.com/',
    image: 'tonzobeast-home',
    alt: 'Tonzobeast online store with graphic streetwear',
    size: [1440, 775],
  },
  {
    name: 'Peter-Paul Altmann',
    label: 'Partner · Film, photo & VFX',
    text: 'Filmmaker and photographer with 30+ years behind the camera: film production, people-focused photography, post-production and special effects. We maintain his websites and contribute to projects for his clients.',
    url: 'https://www.peterpaulaltmann.com/',
    image: 'altmann-camera',
    alt: 'Peter-Paul Altmann holding his camera, as published on his website',
    size: [1365, 1365],
  },
] as const;

export function Partners() {
  const { t } = useLanguage();
  return (
    <section className="partners section container" aria-labelledby="partners-heading">
      <div className="section-heading">
        <div>
          <Eyebrow>{t('Partners & ongoing work')}</Eyebrow>
          <h2 id="partners-heading">{t('Long-term.')}<br />{t('Hands-on.')}</h2>
        </div>
        <p>{t('Some projects never really end. That’s the best compliment we get.')}</p>
      </div>
      <div className="partner-grid">
        {partners.map((p) => (
          <a key={p.name} className="partner-card" href={p.url} target="_blank" rel="noopener">
            <img src={`/images/projects/${p.image}.webp`} alt={t(p.alt)} width={p.size[0]} height={p.size[1]} loading="lazy" />
            <span className="mini-label">{t(p.label)}</span>
            <b>{p.name}</b>
            <span className="partner-text">{t(p.text)}</span>
            <span className="partner-url">{new URL(p.url).hostname.replace('www.', '')} ↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
