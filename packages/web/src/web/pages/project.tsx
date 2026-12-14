import { useLanguage } from '../components/language';
import { useState, type FormEvent } from "react";
import { Eyebrow, Mark, Money, ArrowUpRight, ArrowRight, useCurrency } from "../components/studio";
import { Check } from "lucide-react";
import { ContactSend } from '../components/contact-send';
import { PlanCalculator } from '../components/plan-calculator';
import { serviceOptions, recommendPlan, type Needs } from '../lib/plan-recommendation';

const packageBudgets: Record<string, string> = {
  Website: "Website · €300 / $300",
  "Brand Kickstart": "Brand Kickstart · €499 / $499",
  "Full Brand Launch": "Full Brand Launch · €799 / $799",
  "Free brand audit": "Free brand audit · €0 / $0",
  "Monthly care": "Care plan: €100 / $100 monthly",
  "Annual care": "Annual care: €1,000 per year",
};

export default function Project() {
  const { t } = useLanguage();
  const { currency, price } = useCurrency();
  const initial = new URLSearchParams(window.location.search).get("service") || "Website";
  const [selectedServices, setSelectedServices] = useState([initial]);
  const [needs, setNeeds] = useState<Needs>({ pages: initial === 'Brand Kickstart' ? 1 : 5, identity: false, cards: false, social: false, shop: false, custom: false });
  const recommendation = recommendPlan(selectedServices, needs);
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [goals, setGoals] = useState("");
  const [audience, setAudience] = useState("");
  const [pivot, setPivot] = useState("");
  const [content, setContent] = useState("");
  const [ready, setReady] = useState("A few ideas, but I need guidance");
  const [budget, setBudget] = useState(packageBudgets[initial] || "Let’s find the right fit");
  const [review, setReview] = useState(false);
  const services = [...serviceOptions];
  if (!services.includes(initial)) services.push(initial);
  function toggleService(value: string) {
    setSelectedServices((current) => current.includes(value) ? current.filter((s) => s !== value) : [...current.filter((s) => !(value === 'Monthly care' && s === 'Annual care') && !(value === 'Annual care' && s === 'Monthly care')), value]);
    if (value === 'Brand Kickstart' && !selectedServices.includes(value)) setNeeds((current) => ({ ...current, pages: 1 }));
  }
  function next(e: FormEvent) {
    e.preventDefault();
    if (!selectedServices.length) return;
    setStep(2);
  }
  function draft(e: FormEvent) {
    e.preventDefault();
    setReview(true);
  }
  const body = [t('Hi Moodiac,'), '', `${t('Services:')} ${selectedServices.map((s) => t(s)).join(', ')}`, '', `${t('Name:')} ${name}`, `${t('Email:')} ${email}`, `${t('Business:')} ${company || t('Not specified')}`, `${t('Budget:')} ${t(budget)}`, `${t('Currency:')} ${currency}`, `${t('Materials:')} ${t(ready)}`, '', t('My project:'), description, '', `${t('Goals & desired outcome:')} ${goals || t('To discuss')}`, `${t('Audience:')} ${audience || t('To discuss')}`, `${t('Pivot point & expectations:')} ${pivot || t('To discuss')}`, `${t('Content, pages & materials:')} ${content || t('To discuss')}`, '', t('I understand that work and delivery timing start only after a complete approved brief and scope agreement.'), '', name].join('\n');
  const offerNotes = recommendation.offerEstimates.map(offer => `${t(offer.name)}: ${t('From')} ${price(offer.price)}${offer.monthly ? ` ${t('per month')}` : ''}\n${t(offer.scope)}\n${t(offer.excludes)}`).join('\n\n');
  const completeBody = offerNotes ? `${body}\n\n${t('Selected services: starting scopes, not a combined total')}\n${offerNotes}\n\n${t('We remove overlapping deliverables in the proposal. Selecting a bundle and its components does not mean you should pay twice.')}` : body;
  const submissionDetails = `${completeBody}\n\nRecommendation: ${recommendation.name || 'Tailored proposal'}\nBase: ${recommendation.amount === null ? 'To quote' : price(recommendation.amount)}\nExtras: ${recommendation.extras.join(', ')}\nCare: ${recommendation.care || 'None'}\nPages: ${needs.pages}`;
  const mailto = `mailto:info@moodiac.com?subject=${encodeURIComponent(`${t('New project:')} ${selectedServices.map((s) => t(s)).join(', ')} — ${name}`)}&body=${encodeURIComponent(completeBody)}`;
  return (
    <section className="project-page container">
      <div className="project-intro">
        <Eyebrow>{t("Let’s make something yours")}</Eyebrow>
        <h1>{t("Your next")}<br />
          <em>{t("big thing.")}</em>
          <br />{t("Starts here.")}</h1>
        <p>{t("You don’t need to have it all figured out.")}<br />{t("Tell us what you’re thinking. We’ll help")}<br />{t("shape the brief before we start.")}</p>
        <div className="project-promise">
          <Mark />
          <div>
            <b>{t("Small budget. Big possibility.")}</b>
            <span>{t("Websites from")}{' '}<Money amount={300} />
              <br />{t("A real person on the other end.")}</span>
          </div>
        </div>
        <a className="text-link" href="mailto:info@moodiac.com">{t("Or email info@moodiac.com")}<ArrowUpRight size={16} />
        </a>
        <div className="brief-checklist">
          <Eyebrow>{t("Good work starts with a clear brief")}</Eyebrow>
          <h3>{t("Your pivot point. Our starting point.")}</h3>
          <p>{t("An enquiry can be a first idea. Project work starts only after your full business and brand briefing, materials and scope are approved.")}</p>
          <ul>
            <li>{t("Business, audience and goals")}</li>
            <li>{t("Expectations and desired outcome")}</li>
            <li>{t("Your central message or pivot point")}</li>
            <li>{t("Pages, content direction and calls to action")}</li>
            <li>{t("Photos, text and existing brand materials")}</li>
          </ul>
          <a href="/moodiac-project-brief.txt" download className="text-link">{t("Download the full briefing checklist")}<ArrowUpRight size={16} />
          </a>
          <p className="small">{t("We can create additional material within the agreed scope. Two revision rounds. 50% to start after brief agreement; 50% on agreed-scope approval before launch and handover.")}</p>
        </div>
      </div>
      <div className="project-form">
        <div className="form-progress">
          <span className={step === 1 ? "current" : ""}>
            {step > 1 ? <Check size={12} /> : "01"}{t("Your idea")}</span>
          <div />
          <span className={step === 2 ? "current" : ""}>{t("02 Your details")}</span>
        </div>
        {review ? (
          <div className="draft-review">
            <Eyebrow>{t("Ready for a conversation")}</Eyebrow>
            <h2>{t("Looks like a")}<br />{t("good beginning.")}</h2>
            <p>{t("Review your enquiry, then send it directly to Moodiac. This is a starting conversation, not an approved project brief. We’ll agree scope before work begins.")}</p>
            <dl>
              <div>
                <dt>{t("Project")}</dt>
                <dd>{selectedServices.map((s) => t(s)).join(', ')}</dd>
              </div>
              <div>
                <dt>{t("From")}</dt>
                <dd>
                  {name} · {email}
                </dd>
              </div>
              <div>
                <dt>{t("Your idea")}</dt>
                <dd>{description}</dd>
              </div>
            </dl>
            {submissionDetails.length > 12000 && <p role="alert">{t('This brief is too long for the form. Choose fewer services, shorten the details, or use the email draft below.')}</p>}
            <ContactSend name={name} email={email} company={company} message={description} services={selectedServices} details={submissionDetails} source="main" valid={submissionDetails.length <= 12000} />
            <details className="email-preview">
              <summary>{t("Alternative: view the complete email draft")}</summary>
              <textarea aria-label={t("Complete email draft to copy")} readOnly value={completeBody} rows={12} />
            </details>
            <a href={mailto} className="button">{t("Open email draft")}<ArrowUpRight size={17} />
            </a>
            <button className="text-link" onClick={() => setReview(false)}>{t("Edit my details")}</button>
            <p className="small muted">{t("The email draft is an alternative contact method. It is not sent automatically. To share files, attach them in your email app; this form does not upload files.")}</p>
            <button
              className="copy-button"
              onClick={async (e) => {
                const button = e.currentTarget;
                try {
                  await navigator.clipboard.writeText(completeBody);
                  button.textContent = t("Brief copied");
                } catch {
                  button.textContent = t("Open the complete draft above to copy");
                }
              }}
            >{t("Copy my brief")}</button>
          </div>
        ) : step === 1 ? (
          <form onSubmit={next}>
            <h2>{t("What’s on your mind?")}</h2>
            <p className="muted">{t("Start with an idea. We’ll take it from there.")}</p>
            <fieldset>
              <legend>{t("I’m looking for…")}</legend>
              <p className="small muted">{t("Select everything you need. Monthly and annual care are alternative billing choices.")}</p>
              <div className="service-select">
                {services.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={!selectedServices.includes(s) && selectedServices.length >= 20}
                    className={selectedServices.includes(s) ? "selected" : ""}
                    aria-pressed={selectedServices.includes(s)}
                    onClick={() => toggleService(s)}
                  >
                    {t(s)}
                    {selectedServices.includes(s) && <Check size={13} />}
                  </button>
                ))}
              </div>
              <p className="small muted">{t('Choose up to 20 services. Starting prices are shown separately; the final proposal removes overlaps and confirms the total.')}</p>
            </fieldset>
            <PlanCalculator services={selectedServices} needs={needs} onChange={setNeeds} />
            <label htmlFor="description">{t("Tell us a little about your project")}<span>*</span>
            </label>
            <textarea
              id="description"
              aria-label={t("Tell us a little about your project")}
              placeholder={t("What do you do? What would you like to create? What should it feel like?")}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              minLength={10}
              maxLength={4000}
              rows={5}
            />
            <details className="guided-brief">
              <summary>{t("Add your briefing direction (optional for an enquiry)")}</summary>
              <p className="small muted">{t("Useful now; required in the approved project brief before we start.")}</p>
              <label htmlFor="goals">{t("Goals and desired outcome")}</label>
              <textarea
                id="goals"
                aria-label={t("Goals and desired outcome")}
                placeholder={t("What should change? What will success look like?")}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                maxLength={600}
                rows={3}
              />
              <label htmlFor="audience">{t("Your ideal audience")}</label>
              <input
                id="audience"
                aria-label={t("Your ideal audience")}
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                placeholder={t("Who are we speaking to?")}
                maxLength={300}
              />
              <label htmlFor="pivot">{t("Your pivot point and expectations")}</label>
              <textarea
                id="pivot"
                aria-label={t("Your pivot point and expectations")}
                value={pivot}
                onChange={(e) => setPivot(e.target.value)}
                placeholder={t("The central message, direction or change you want to build around.")}
                maxLength={600}
                rows={3}
              />
              <label htmlFor="content">{t("Pages, content direction and materials")}</label>
              <textarea
                id="content"
                aria-label={t("Pages, content direction and materials")}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={t("What belongs on the site? Which photos and text are ready? What should we create?")}
                maxLength={800}
                rows={3}
              />
            </details>
            <label htmlFor="materials">{t("How much material do you have ready?")}</label>
            <select id="materials" value={ready} onChange={(e) => setReady(e.target.value)}>
              <option value="A few ideas, but I need guidance">{t("A few ideas, but I need guidance")}</option>
              <option value="Some text, a logo or a few photos">{t("Some text, a logo or a few photos")}</option>
              <option value="Everything is ready to go">{t("Everything is ready to go")}</option>
            </select>
            <label htmlFor="budget">{t("What’s your starting budget?")}</label>
            <select id="budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
              {selectedServices.includes("Free brand audit") && <option value="Free brand audit · €0 / $0">{t("Free brand audit · €0 / $0")}</option>}
              <option value="Website · €300 / $300">{t("Website · €300 / $300")}</option>
              <option value="Brand Kickstart · €499 / $499">{t("Brand Kickstart · €499 / $499")}</option>
              <option value="Full Brand Launch · €799 / $799">{t("Full Brand Launch · €799 / $799")}</option>
              <option value="Under €500 / $500">{t('Under €500 / $500')}</option>
              <option value="€500–€1,000 / $500–$1,000">{t('€500–€1,000 / $500–$1,000')}</option>
              <option value="€1,000+ / $1,000+">{t('€1,000+ / $1,000+')}</option>
              <option value="Care plan: €100 / $100 monthly">{t("Care plan: €100 / $100 monthly")}</option>
              <option value="Annual care: €1,000 per year">{t("Annual care: €1,000 per year")}</option>
              <option value="Let’s find the right fit">{t("Let’s find the right fit")}</option>
            </select>
            <button className="button form-next" type="submit" disabled={!selectedServices.length}>{t("Next: your details")}<ArrowRight size={17} />
            </button>
            <p className="small muted">{t("No commitment. A conversation first; a complete agreed brief before project work.")}</p>
          </form>
        ) : (
          <form onSubmit={draft}>
            <h2>{t("A name to the idea.")}</h2>
            <p className="muted">{t("So we know who to say hello to.")}</p>
            <label htmlFor="name">{t("Your name")}<span>*</span>
            </label>
            <input
              id="name"
              aria-label={t("Your name")}
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              placeholder={t("Your name")}
              maxLength={100}
            />
            <label htmlFor="email">{t("Your email")}<span>*</span>
            </label>
            <input
              id="email"
              aria-label={t("Your email")}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder={t("you@yourbusiness.com")}
              maxLength={200}
            />
            <label htmlFor="company">{t("Business or brand")}<span className="optional">{t("optional")}</span>
            </label>
            <input
              id="company"
              aria-label={t("Business or brand")}
              autoComplete="organization"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={t("Already named or still dreaming?")}
              maxLength={200}
            />
            <div className="enquiry-note">
              <Mark />
              <p>{t("Review your details before sending. The contact form saves your enquiry securely in our project database. Nothing is submitted until you consent and select Send enquiry.")}</p>
            </div>
            <div className="form-buttons">
              <button type="button" className="back-button" onClick={() => setStep(1)}>{t("← Back")}</button>
              <button type="submit" className="button">{t("Review my brief")}<ArrowRight size={17} />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
