import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from './language';
import { ButtonLink, Eyebrow } from './studio';
import { toolbox } from '../lib/toolbox';

export function Toolbox() {
  const { t } = useLanguage();
  const hasReferral = toolbox.some((g) => g.tools.some((tool) => tool.referral));
  return (
    <section className="runable-section toolbox container" aria-labelledby="toolbox-heading">
      <div className="runable-head">
        <Eyebrow>{t('The rest of our toolbox')}</Eyebrow>
        <h2 id="toolbox-heading">{t('Our tools.')}<br /><em>{t('Yours to explore.')}</em></h2>
        <p>{t('Depending on the project, we work with these and many more. Try them for free. You’ll see quickly: great results don’t come from a few prompts. They come from a trained eye.')}</p>
      </div>
      {toolbox.map((group) => (
        <div className="toolbox-group" key={group.group}>
          <h3 className="mini-label">{t(group.group)}</h3>
          <ul>
            {group.tools.map((tool) => (
              <li key={tool.name}>
                <a
                  className="tool-card"
                  href={tool.referral ?? tool.url}
                  target="_blank"
                  rel={tool.referral ? 'sponsored noopener' : 'noopener'}
                  data-referral={tool.referral ? tool.name.toLowerCase() : undefined}
                >
                  <img src={`/images/tools/${tool.logo}.png`} alt="" width={40} height={40} loading="lazy" />
                  <span className="tool-body">
                    <span className="tool-top"><b>{tool.name}{tool.referral ? '*' : ''}</b><small>{t(tool.price)}</small></span>
                    <span className="tool-what">{t(tool.what)}</span>
                    <span className="tool-meta">{tool.users ? t(tool.users) : new URL(tool.url).hostname.replace('www.', '')}</span>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                  <span className="sr-only">{t('(opens in a new tab)')}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="toolbox-pitch">
        <div>
          <b>{t('Hit a wall?')}</b>
          <p>{t('Anyone can pick up a brush. Giving the picture life takes skill. Experiment for free, or hand it to the pros and get back to your life.')}</p>
        </div>
        <ButtonLink light>{t('Hand it to Moodiac')}</ButtonLink>
      </div>
      <p className="runable-source">
        {hasReferral && <>{t('* Referral link: signing up through it costs you nothing and supports our free advice.')}{' '}</>}
        {t('User figures are approximate, from public reports (November 2026). Names and logos belong to their owners.')}
      </p>
    </section>
  );
}
