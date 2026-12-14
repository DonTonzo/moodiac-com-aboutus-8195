import { useLanguage } from '../components/language';
import { useState } from "react";
import { StarterBundles } from "../components/packages";
import { ServiceDirectory } from './services';
import {
  ButtonLink,
  ClosingCTA,
  Eyebrow,
  FAQ,
  Money,
  TickList,
  useCurrency,
  Mark,
} from "../components/studio";

export default function Pricing() {
  const { t } = useLanguage();
  const [annual, setAnnual] = useState(false);
  const { saving } = useCurrency();
  return (
    <>
      <section className="page-hero container">
        <Eyebrow>{t("Your website. Your way.")}</Eyebrow>
        <h1>{t("Big first impression.")}<br />{t("Small investment.")}</h1>
        <p>{t("Custom design, clear pricing and a real creative partner.")}<br />{t("No agency-sized budget required.")}</p>
      </section>
      <StarterBundles />
      <section className="pricing-grid container">
        <article className="website-plan">
          <Eyebrow>{t("01 / Build your presence")}</Eyebrow>
          <h2>{t("Your website.")}<br />{t("Made for you.")}</h2>
          <div className="plan-price">
            <span>{t("from")}</span>
            <Money amount={300} />
            <small>{t("one-time build")}</small>
          </div>
          <p>{t("A modern website to introduce yourself, tell your story and help your business get found.")}</p>
          <TickList
            items={[
              "Up to 5 custom-designed pages",
              "Responsive on mobile, tablet and desktop",
              "Your content, tailored to your brand",
              "Basic on-page SEO setup",
              "Two consolidated revision rounds",
              "Delivery and deployment",
              "24-hour launch possible after agreement",
            ]}
          />
          <ButtonLink to="/start?service=Website">{t("Let’s build your website")}</ButtonLink>
          <p className="small muted">{t("Exact scope agreed before starting. Shops, custom features and additional pages quoted separately.")}</p>
        </article>
        <article className="care-plan" id="ongoing-care">
          <div className="plan-header">
            <Eyebrow>{t("02 / Keep it in a good mood")}</Eyebrow>
            <Mark />
          </div>
          <h2>{t("Ongoing care.")}<br />{t("Zero tool juggling.")}</h2>
          <div className="billing-toggle" aria-label={t("Care billing")}>
            <button aria-pressed={!annual} onClick={() => setAnnual(false)}>{t("Monthly")}</button>
            <button aria-pressed={annual} onClick={() => setAnnual(true)}>{t("Annually")}<span>{t("Save {save}", { save: saving })}</span>
            </button>
          </div>
          <div className="plan-price">
            {annual ? (
              <>
                <Money amount={1000} />
                <small>{t("per year · all costs included")}</small>
              </>
            ) : (
              <>
                <Money amount={100} />
                <small>{t("per month")}</small>
              </>
            )}
          </div>
          <p>{t("We don’t disappear after launch. We handle agreed updates, maintenance and support so you can focus on your business.")}</p>
          <TickList
            items={[
              "Text updates and image refreshes",
              "Minor page-order and style adjustments",
              "Ongoing maintenance and support",
              "Hosting funded from the monthly retainer",
              "Platform and domain costs agreed upfront",
              ...(annual
                ? ["Annual package: all agreed costs included"]
                : ["Annual option available for €1,000"]),
            ]}
          />
          <ButtonLink to={`/start?service=${annual ? "Annual care" : "Monthly care"}`} light>{t("Let’s talk ongoing care")}</ButtonLink>
          <p className="small">{t("Changes within the agreed website scope. New pages, extensive content, brand overhauls and advanced features are quoted separately. Ongoing care is separate from the build. Sites may go offline for late or missed payments.")}</p>
        </article>
      </section>
      <section className="pricing-notes narrow section">
        <Eyebrow>{t("No fine-print surprises")}</Eyebrow>
        <h2>{t("A few things,")}<br />{t("out in the open.")}</h2>
        <div className="note-row">
          <span>01</span>
          <div>
            <h3>{t("Your content sets the pace.")}</h3>
            <p>{t("Work starts only after a complete business and brand brief is approved: your goals, audience, expectations, pivot point, page content and visual materials. We can create additional content within the agreed scope. A 24-hour launch is possible for a ready, agreed small website—not a promise for every project or brand bundle.")}</p>
          </div>
        </div>
        <div className="note-row">
          <span>02</span>
          <div>
            <h3>{t("Hosting is part of the conversation.")}</h3>
            <p>{t("Hosting and domain costs depend on your chosen provider and domain. Ongoing care is separate from the one-time website or brand package. Monthly hosting is funded from the retainer; annual care includes all agreed costs. Provider costs are confirmed before agreement.")}</p>
          </div>
        </div>
        <div className="note-row">
          <span>03</span>
          <div>
            <h3>{t("Keep your care payments up to date.")}</h3>
            <p>{t("Late or missed retainer payments may mean the website goes offline. Payment dates, notice and restoration details will be included in your service agreement before launch.")}</p>
          </div>
        </div>
        <div className="note-row">
          <span>04</span>
          <div>
            <h3>{t("Two milestones. Two revision rounds.")}</h3>
            <p>{t("50% is due after brief and scope agreement to start. The remaining 50% is due after final approval against that agreed brief, before launch and final handover. Two consolidated revision rounds are included in each starter package. New directions and extra deliverables get an agreed quote—not an open-ended approval loop.")}</p>
          </div>
        </div>
        <div className="note-row">
          <span>05</span>
          <div>
            <h3>{t("Need more than a five-page website?")}</h3>
            <p>{t("Beyond the starter bundles, shops, apps, custom integrations and bigger websites get a tailored quote. Business cards and social templates are design deliverables; printing and campaign management are not included. Currency amounts are separately stated prices, not live exchange-rate conversions. Taxes and final terms will be confirmed in your proposal.")}</p>
          </div>
        </div>
      </section>
      <FAQ />
      <ServiceDirectory compact />
      <ClosingCTA />
    </>
  );
}
