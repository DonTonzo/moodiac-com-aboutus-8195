import { useLanguage } from './language';
import { ButtonLink, Eyebrow, Mark, Money, ArrowUpRight } from "./studio";

export function ClientStory() {
  const { t, language } = useLanguage();
  return (
    <section className="client-story section container">
      <div className="client-story-heading">
        <Eyebrow>{t("What our clients say")}</Eyebrow>
        <h2>{t("Real people.")}<br />{t("Real beginnings.")}</h2>
        <p>{t("A story from someone who took the leap.")}</p>
      </div>
      <figure className="client-quote">
        {language !== 'en' && <p className="small muted">{t('Translation of the original English testimonial.')}</p>}
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <blockquote>{t("It was a process on eye level where we explored all ideas, and he has been not only professional but the most patient and passionate creative I could have wished for.")}</blockquote>
        <figcaption>
          <span className="client-initials" aria-hidden="true">{t("LM")}</span>
          <div>
            <strong>{t("Lara Maier-Geuenich")}</strong>
            <span>{t("Life and Business Coach")}</span>
            <a href="https://causeiamworthit.com" target="_blank" rel="noopener noreferrer">{t("causeiamworthit.com")}<ArrowUpRight size={12} />
            </a>
          </div>
        </figcaption>
        <details className="full-testimonial">
          <summary>{t("Read Lara’s full story")}</summary>
          <p>{t("“I decided in the beginning of the year to follow my heart and to open my own coaching business. Moodiac.ai has guided me through the full process of setting up and creating my website, not only by choosing the right hosting platform and creating the wonderful site, but also in how to focus on the right approach. It was a process on eye level where we explored all ideas, and he has been not only professional but the most patient and passionate creative I could have wished for. I also got all necessary tools to start taking over, which is something I would have never expected and am beyond grateful for. Thank you for making my dream come true. I will definitely recommend anyone looking for a beautiful site to get in touch with you.”")}</p>
        </details>
      </figure>
    </section>
  );
}

export function FreeAudit() {
  const { t } = useLanguage();
  return (
    <section className="free-audit container">
      <div>
        <Eyebrow>{t("A fresh perspective. On us.")}</Eyebrow>
        <h2>{t("Is your brand living")}<br />{t("up to its potential?")}</h2>
        <p>{t("A free, no-obligation 30-minute brand audit. We review your brand and digital presence, explore your ideas and identify practical next steps.")}</p>
        <ButtonLink to="/start?service=Free%20brand%20audit">{t("Request your free brand audit")}</ButtonLink>
        <span className="audit-note">{t("No strings attached. Just a useful conversation.")}</span>
      </div>
      <div className="audit-art" aria-hidden="true">
        <Mark />
        <span>{t("Fresh eyes.")}<br />{t("New possibilities.")}</span>
        <b>
          <Money amount={0} />
          <span>{t("30 minutes. All about you.")}</span>
        </b>
      </div>
    </section>
  );
}

const process = [
  [
    "I",
    "Discovery & consultation",
    "Your business, audience and goals first. We listen, ask the useful questions and gather the existing logos, content and references that give the brief its starting point.",
  ],
  [
    "II",
    "Strategy & planning",
    "Turn the conversation into an approved direction: priorities, page structure, deliverables and what success should look like. Scope, cost and responsibilities are agreed before work starts.",
  ],
  [
    "III",
    "Design & development",
    "Bring the direction into real layouts, words and visuals. We connect the identity to the experience and keep you involved while the work takes shape.",
  ],
  [
    "IV",
    "Refinement & optimization",
    "Review together against the brief. Consolidated feedback keeps the two included revision rounds focused; we check mobile layouts, readability and the important interactions.",
  ],
  [
    "V",
    "Launch & ongoing support",
    "Approve the agreed work, prepare the handover and launch when everything is ready. Optional ongoing care covers agreed updates and maintenance—not unlimited redesigns.",
  ],
];
export function OriginalProcess() {
  const { t } = useLanguage();
  return (
    <section className="original-process section container">
      <div className="section-heading">
        <div>
          <Eyebrow>{t("Our process")}</Eyebrow>
          <h2>{t("From first conversation")}<br />{t("to your next chapter.")}</h2>
        </div>
        <p>{t("Your world, understood. A clear plan.")}<br />{t("Support beyond the launch.")}</p>
      </div>
      <ol className="process-list">
        {process.map(([n, title, description]) => (
          <li key={n}>
            <span className="process-number">{n}</span>
            <div>
              <h3>{t(title)}</h3>
              <p>{t(description)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
