import { useLanguage } from './language';
import { useState } from "react";
import { ArrowUpRight, ButtonLink, Dialog, Eyebrow } from "./studio";
import { BrandBoard } from "./brand-board";
import { AltmannCase } from "./altmann-case";

const previews = [
  ['cause-cover-approved', 'Curated Cause I Am Worth It identity presentation with the turquoise mark and original website portrait'],
  ['altmann-cover-approved', 'Peter-Paul Altmann black brand folio with the circular Peter-Paul Rocks signature and brass lettering'],
  ['siller-cover-approved', 'Curated Siller presentation with an architectural staircase visualization and editorial caption'],
  ['tonzobeast-cover-approved', 'Curated Tonzobeast presentation with graphic streetwear from the storefront, crimson typography and black framing'],
  ['eta-cover-approved', 'Curated ETA Motors redesign proposal with the supplied logo, cyan accents and conceptual riding imagery'],
  ['gutekunst-cover-approved', 'Curated Gemüse Gutekunst modernization concept with heritage logo, forest-green framing and vivid produce'],
  ['healingjourney-cover-approved', 'The Healing Journey visual identity with the original sage wordmark and illustrated therapy scene'],
  ['p2rocks-photo-cover-approved', 'P2ROCKS Photography identity and website with bold typography over a photograph by Peter-Paul Altmann'],
] as const;

const projects = [
  {
    name: "Cause I Am Worth It",
    category: "Brand identity / Website",
    image: "cause-worth-it",
    alt: "Cause I Am Worth It website with turquoise branding, mountain imagery and coaching introduction",
    headline: "A gentler first impression.",
    description:
      "An identity and website built around a personal, reassuring presence. Soft landscape imagery, a clear introduction and a distinctive turquoise mark bring the message together.",
    images: ["cause-worth-it", "cause-logo"],
  },
  {
    name: "Peter-Paul Altmann",
    category: "Brand identity / Portfolio website",
    image: "altmann-home",
    alt: "Peter-Paul Altmann portfolio website presenting film production and VFX work with a cinematic black and gold design",
    headline: "The craft. The character. The creator.",
    description:
      "A recognizable personal presence for film, photography and post-production. The Peter-Paul Rocks signature, cinematic black-and-brass framing and image-led galleries connect the creator to the craft—from the first impression to the smallest brand detail.",
    images: [],
    url: "https://www.peterpaulaltmann.com/",
  },
  {
    name: "Siller",
    category: "Design concepts / 3D visualization",
    image: "siller-interior",
    alt: "Siller staircase and interior visualization showing a spiral glass staircase in a bright contemporary living space",
    headline: "Product design, in another dimension.",
    description:
      "Staircase and interior design concepts, explored through rendering and product-centered visual presentation. The work makes form, materials and the surrounding space part of the same story.",
    images: ["siller-interior", "siller-staircase", "siller-identity"],
  },
  {
    name: "Tonzobeast",
    category: "E-commerce / Website",
    image: "tonzobeast-home",
    alt: "Tonzobeast streetwear storefront with a black-and-red design, bold Dress Like You Mean It headline and Main Character T-shirt imagery",
    headline: "A storefront with no default settings.",
    description:
      "An expressive online home for graphic streetwear. Bold typography, a black-and-red direction and product-led storytelling connect the storefront, collections and brand community.",
    images: ["tonzobeast-home"],
    url: "https://www.tonzobeast.com/",
  },
  {
    name: "ETA Motors",
    category: "Brand / Website redesign proposal",
    image: "eta-brand-board",
    alt: "ETA Motors proposed identity board with a black and cyan checkered logo, typography, electric motorcycle concept imagery and merchandise mockups",
    headline: "Electric ambition. A new direction.",
    description:
      "A new creative direction for ETA Motors: black, cyan and white, a distinctive checkered identity and a modern bilingual website approach. Electric trial-bike motors and conversion kits provide the starting point for a sharper, more energetic brand presence.",
    images: [],
    url: "https://www.eta-motors.com/",
  },
  {
    name: "Gemüse Gutekunst",
    category: "Original website / New brand concept",
    image: "gutekunst-brand-concept",
    alt: "New Gemüse Gutekunst brand concept with the heritage produce logo, cream and forest-green palette, vivid tomatoes, kraft packaging, produce crate, van and website mockups",
    headline: "Good roots. Fresh possibilities.",
    description:
      "An original website built around 16 years ago, still presenting Gutekunst’s story today. The fruit and vegetable business in Starnberg traces its history to 1946 on its existing site. Here, that established character meets a new creative exploration: the heritage logo, rich greens, warm cream and produce imagery brought into a more contemporary visual world.",
    images: ["gutekunst-original-home"],
    url: "https://www.gemuese-gutekunst.de/",
  },
  {
    name: "The Healing Journey",
    category: "Visual identity / Website / Content",
    image: "healingjourney-home",
    alt: "The Healing Journey website with a sage wordmark, illustrated therapy scene and Greek introduction",
    headline: "A calm identity. A clear next step.",
    description: "Visual identity and website for psychologist Anna Konstanta. A soft sage palette, expressive wordmark and illustrated visual language create a welcoming first impression. The work connects service pages, online booking and calendar functionality with blog writing—one consistent presence, from discovering the practice to choosing an appointment.",
    images: ["healingjourney-home"],
    url: "https://www.healingjourney.gr/",
  },
  {
    name: "P2ROCKS Photography",
    category: "Visual identity / Photography website",
    image: "p2rocks-photo-home",
    alt: "P2ROCKS Photography homepage with oversized Peter-Paul Rocks typography and photography by Peter-Paul Altmann",
    headline: "His photography. Our frame of mind.",
    description: "A bold identity and digital home for Peter-Paul Altmann’s photography. Moodiac shaped the visual identity, art direction, copy and website design and build. Oversized typography, photography-led layouts and themed galleries connect the images with the stories behind them.",
    images: ["p2rocks-photo-home", "p2rocks-photo-gallery"],
    url: "https://moodiac.wixsite.com/p2rocks-photo",
  },
];

// All eight covers share the approved Healing Journey master layout.
// Home: one project each across portfolio, wellbeing, e-commerce and 3D visualization.
const homeSelection = [1, 6, 3, 2];

export function Portfolio({ compact = false, selection }: { compact?: boolean; selection?: number[] }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);
  const project = selected === null ? null : projects[selected];
  const visibleIndices = selection ?? (compact ? homeSelection : projects.map((_, i) => i));
  return (
    <>
      <div className={`portfolio-grid ${compact ? "portfolio-compact" : ""}`}>
        {visibleIndices.map((i) => {
          const p = projects[i]!;
          return (
          <button
            className={`portfolio-card portfolio-${i}`}
            key={p.name}
            onClick={() => setSelected(i)}
            aria-label={t('Explore {name} project', { name: p.name })}
          >
            <div className="portfolio-image">
              <img
                src={`/images/projects/${previews[i]![0]}.webp`}
                alt={t('{name} — portfolio cover', { name: p.name })}
                width={1536}
                height={1024}
                loading={compact ? "eager" : "lazy"}
              />
              <span className="portfolio-open">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <div className="portfolio-caption">
              <div>
                <h3>{t(p.name)}</h3>
                <span>{t(p.category)}</span>
              </div>
              <span className="portfolio-index">0{i + 1}</span>
            </div>
            {!compact && <p>{t(p.headline)}</p>}
          </button>
          );
        })}
      </div>
      {project && (
        <Dialog title={t(project.name)} onClose={() => setSelected(null)}>
          <div className="project-case">
            <Eyebrow>{t(project.category)}</Eyebrow>
            <h3>{t(project.headline)}</h3>
            <p>{t(project.description)}</p>
            {project.name === "P2ROCKS Photography" && <p className="project-credit">{t("Photography by Peter-Paul Altmann. Everything else by Moodiac.")}</p>}
            {"url" in project && typeof project.url === "string" && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-link">
                {project.name === "ETA Motors"
                  ? t("Visit existing eta-motors.com")
                  : project.name === "Gemüse Gutekunst"
                    ? t("Visit existing gemuese-gutekunst.de")
                    : project.name === "Peter-Paul Altmann"
                      ? t("Visit peterpaulaltmann.com")
                    : project.name === "The Healing Journey"
                      ? t("Visit healingjourney.gr")
                    : project.name === "P2ROCKS Photography"
                      ? t("Visit the photography website")
                    : t("Visit tonzobeast.com")} <ArrowUpRight size={16} />
              </a>
            )}
            {project.name === "Peter-Paul Altmann" && <AltmannCase />}
            {project.images.length > 0 && <div className="case-images">
              {project.images.map((image, i) => (
                <img
                  key={image}
                  src={`/images/projects/${image}.webp`}
                  alt={
                    project.name === "Gemüse Gutekunst"
                      ? t("Original Gemüse Gutekunst website with heritage logo, tomato imagery and Besser essen. Besser leben. headline, captured in November 2026")
                      : project.name === "P2ROCKS Photography" && i === 1
                        ? t("P2ROCKS Photography gallery with image-filled typography and themed photography collections")
                      : i === 0 ? t(project.alt) : t('{name} — additional project visual {number}', { name: project.name, number: i + 1 })
                  }
                  loading="lazy"
                />
              ))}
            </div>}
            {project.name === "The Healing Journey" && (
              <details className="healingjourney-details">
                <summary>{t("Booking, calendar & blog")}</summary>
                <p>{t("A practical booking flow with date and time selection, alongside a blog with written articles and a consistent illustrated style.")}</p>
                <div className="case-images">
                  <img src="/images/projects/healingjourney-calendar.webp" alt={t("The Healing Journey booking calendar with date selection and available appointment times")} loading="lazy" />
                  <img src="/images/projects/healingjourney-blog.webp" alt={t("The Healing Journey blog with Greek articles and sage-toned illustrations")} loading="lazy" />
                </div>
              </details>
            )}
            {project.name === "Gemüse Gutekunst" && (
              <div className="case-brand-showcase">
                <Eyebrow>{t("A fresh brand direction")}</Eyebrow>
                <h3>{t("Same roots. A fresher expression.")}</h3>
                <BrandBoard name="Gemüse Gutekunst" image="gutekunst-brand-concept" alt={t(project.alt)}>{t("Forest green and warm cream give the heritage room to breathe. Vivid produce and tactile materials add appetite and character across packaging, digital design and everyday brand touchpoints.")}</BrandBoard>
              </div>
            )}
            {project.name === "ETA Motors" && (
              <div className="case-brand-showcase">
                <Eyebrow>{t("Proposed identity / Concept applications")}</Eyebrow>
                <h3>{t("A complete visual direction.")}</h3>
                <BrandBoard
                  name="ETA Motors"
                  image="eta-motors-brand-board"
                  alt={t(project.alt)}
                >{t("A bold checkered mark, electric cyan and purposeful typography connect the identity, digital experience and merchandise into one energetic visual direction.")}</BrandBoard>
              </div>
            )}
            {project.name === "Tonzobeast" && (
              <div className="case-brand-showcase">
                <Eyebrow>{t("Brand exploration")}</Eyebrow>
                <h3>{t("Beyond the storefront.")}</h3>
                <BrandBoard
                  name="Tonzobeast"
                  image="tonzobeast-brand-board"
                  alt={t("Tonzobeast brand-kit board with an angular red symbol, black, red and cream palette, logo lockups, typography, patterns, streetwear and hangtag mockups, and social graphics")}
                >{t("Crimson, black and cream. A graphic identity with attitude across print, streetwear and social media. Explore the logo family and visual system in the brand book below.")}</BrandBoard>
              </div>
            )}
            {project.name === "Tonzobeast" && (
              <section className="case-brand-showcase brand-book" aria-labelledby="tonzobeast-book-title">
                <Eyebrow>{t("Brand introduction / Collaboration guide")}</Eyebrow>
                <h3 id="tonzobeast-book-title">{t("The identity, in detail.")}</h3>
                <figure className="brand-board">
                  <a
                    href="/documents/tonzobeast-brand-book.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("Open Tonzobeast brand book PDF in a new tab")}
                  >
                    <img
                      src="/images/brand/tonzobeast-brand-book-cover.webp"
                      alt={t("Tonzobeast brand-book cover with a crimson script logo, cream diamond symbol and Graphic streetwear. Worn your way. tagline on black")}
                      width={1536}
                      height={864}
                      loading="lazy"
                    />
                  </a>
                  <figcaption>
                    <p>{t("The 13-page brand book brings together the story, logo family, colors, typography, imagery, voice and collaboration approach.")}</p>
                    <div className="brand-book-actions">
                      <a
                        className="text-link"
                        href="/documents/tonzobeast-brand-book.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                      >{t("Read the brand book")}<span className="sr-only">{t("(PDF, opens in a new tab)")}</span>
                        <ArrowUpRight size={16} />
                      </a>
                      <a
                        className="text-link"
                        href="/documents/tonzobeast-brand-book.pdf"
                        download="Tonzobeast-Brand-Book.pdf"
                      >{t("Download brand book (PDF)")}</a>
                    </div>
                  </figcaption>
                </figure>
              </section>
            )}
            <ButtonLink to="/start">{t("Let’s create your next chapter")}</ButtonLink>
          </div>
        </Dialog>
      )}
    </>
  );
}
