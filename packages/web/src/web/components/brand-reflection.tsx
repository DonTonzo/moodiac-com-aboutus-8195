import { useLanguage } from './language';
import { useState } from 'react';
import { ButtonLink, Eyebrow } from './studio';

const questions = [
  ['audience', 'Would your ideal customer recognize themselves here?', 'Clarify who you help. Make the opening message about their situation, not a list of everything you do.'],
  ['message', 'Can someone understand your offer in a few seconds?', 'Lead with a plain-language offer, one useful benefit and evidence that supports it.'],
  ['identity', 'Do your website, social profiles and materials feel connected?', 'Bring the essentials together: one logo family, a useful palette, consistent type and a recognizable image style.'],
  ['action', 'Is the next step obvious and easy on mobile?', 'Choose one clear next step. Check that links, contact information and forms work on a small screen.'],
] as const;

export function BrandReflection() {
  const { t } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [reviewed, setReviewed] = useState(false);
  const complete = questions.every(([id]) => answers[id]);
  const priorities = questions.filter(([id]) => answers[id] !== 'clear');
  return (
    <section className="brand-reflection section container" aria-labelledby="brand-check-title">
      <div>
        <Eyebrow>{t("A useful starting point")}</Eyebrow>
        <h2 id="brand-check-title">{t("Four questions.")}<br />{t("A clearer next step.")}</h2>
        <p>{t("You don’t need a mysterious brand score. You need to know what deserves attention. Take a quick look at your presence through your customer’s eyes.")}</p>
        <p className="small muted">{t("A simple reflection, not an expert audit. Your selections stay on this page and are not submitted to us.")}</p>
      </div>
      <form className="brand-check-form" onSubmit={(event) => { event.preventDefault(); setReviewed(true); }}>
        {questions.map(([id, label], index) => (
          <label key={id} htmlFor={`brand-check-${id}`}><span>0{index + 1} / {t(label)}</span>
            <select id={`brand-check-${id}`} value={answers[id] ?? ''} required onChange={(event) => { setAnswers({ ...answers, [id]: event.target.value }); setReviewed(false); }}>
              <option value="">{t("Choose your reflection")}</option><option value="clear">{t("Yes — it’s clear")}</option><option value="mixed">{t("Partly — there’s room to improve")}</option><option value="attention">{t("Not yet — this needs attention")}</option>
            </select>
          </label>
        ))}
        <button className="brand-check-submit" type="submit" disabled={!complete}>{t("Show my next steps")}</button>
        {reviewed && <output className="brand-check-results">
          <h3>{priorities.length ? t("Start with these priorities.") : t("Keep the essentials working.")}</h3>
          {priorities.length ? <ul>{priorities.map(([id, , advice]) => <li key={id}>{t(advice)}</li>)}</ul> : <p>{t("Your answers suggest the essentials feel clear to you. Test them with a real customer, keep the content current and check the mobile experience. This is reflection, not a verified assessment.")}</p>}
          <ButtonLink to="/start?service=Free%20brand%20audit">{t("Discuss it in a free brand audit")}</ButtonLink>
          <button className="text-link" type="button" onClick={() => { setAnswers({}); setReviewed(false); }}>{t("Start again")}</button>
        </output>}
      </form>
    </section>
  );
}