import { useLanguage } from './language';
import { Link } from "wouter";
import { ArrowUpRight, ButtonLink, Eyebrow, Money, TickList } from "./studio";

export const starterPackages = [
  {
    name: "Website",
    price: 300,
    tagline: "Your introduction, made yours.",
    items: [
      "Up to 5 custom introduction pages",
      "Responsive design + basic on-page SEO",
      "Your supplied content and identity",
      "Two revision rounds",
    ],
  },
  {
    name: "Brand Kickstart",
    price: 499,
    tagline: "Your first identity. Your first home online.",
    items: [
      "One-page custom website",
      "One logo concept",
      "Brand colors + typography",
      "Favicon",
      "Two revision rounds",
    ],
  },
  {
    name: "Full Brand Launch",
    price: 799,
    tagline: "A joined-up brand, ready for its next chapter.",
    items: [
      "Up to 5 custom website pages",
      "Logo design + mini brand guide",
      "Business card design",
      "Three social templates",
      "Two revision rounds",
    ],
  },
];

export function StarterBundles({ teaser = false }: { teaser?: boolean }) {
  const { t } = useLanguage();
  return (
    <section className={`starter-bundles container section ${teaser ? "bundle-teaser" : ""}`}>
      <div className="section-heading">
        <div>
          <Eyebrow>{t("A small start. A complete first impression.")}</Eyebrow>
          <h2>{t("Don’t just launch a website.")}<br />{t("Launch")}{' '}<em>{t("your brand.")}</em>
          </h2>
        </div>
        <p>{t("One clear brief. One coherent direction.")}<br />{t("Affordable starter packages for what comes next.")}</p>
      </div>
      <div className={`bundle-grid ${teaser ? "two" : ""}`}>
        {starterPackages
          .filter((p) => !teaser || p.name !== "Website")
          .map((p, i) => (
            <article
              className={`bundle-card ${p.name === "Full Brand Launch" ? "bundle-featured" : ""}`}
              key={p.name}
            >
              <div className="bundle-top">
                <span>
                  0{i + 1} / {p.name === "Website" ? t("WEB") : t("WEB + BRAND")}
                </span>
                {p.name === "Full Brand Launch" && (
                  <span className="bundle-tag">{t("The complete start")}</span>
                )}
              </div>
              <h3>{t(p.name)}</h3>
              <p>{t(p.tagline)}</p>
              <div className="bundle-price">
                <Money amount={p.price} />
                <small>{t("one-time project")}</small>
              </div>
              <TickList items={p.items} />
              <ButtonLink
                to={`/start?service=${encodeURIComponent(p.name)}`}
                light={p.name === "Full Brand Launch"}
              >{t('Choose {name}', { name: p.name === 'Website' ? t('your website') : p.name })}
              </ButtonLink>
            </article>
          ))}
      </div>
      <div className="bundle-foot">
        <p>{t("Complete approved brief required to start. Two consolidated revision rounds within the agreed scope. Care, printing, shops and extra features are separate. Taxes and final terms confirmed in your proposal.")}</p>
        <Link href={teaser ? "/websites" : "/start"} className="text-link">
          {teaser ? t("Compare all packages") : t("Start with your brief")}
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
