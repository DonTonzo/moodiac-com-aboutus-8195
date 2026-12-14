import { useLanguage } from '../components/language';
import { Link } from "wouter";
import { Monitor, Sparkles, Timer, MousePointer2, Layers, Heart } from "lucide-react";
import { ClientStory, FreeAudit } from "../components/legacy-content";
import { BrandReflection } from "../components/brand-reflection";
import { Portfolio } from "../components/portfolio";
import { StarterBundles } from "../components/packages";
import { ServiceDirectory } from './services';
import { ClientLogos } from "../components/trust";
import {
  ButtonLink,
  Eyebrow,
  Money,
  Mark,
  ClosingCTA,
  FAQ,
  ArrowUpRight,
  ArrowRight,
} from "../components/studio";

export default function Home() {
  const { t } = useLanguage();
  return (
    <>
      <section className="hero container">
        <Eyebrow>{t("Experienced design. A fresh start for your brand.")}</Eyebrow>
        <h1>{t("Great websites.")}<br />{t("Small budgets.")}<span className="hero-spark">
            <Mark />
          </span>
        </h1>
        <p>{t("For the just-starting. The dream-chasing. The next big thing.")}{' '}<br className="desktop-br" />{t("Websites, identities and complete starter brands—with experience behind every detail.")}</p>
        <div className="hero-actions">
          <ButtonLink>{t("Build my website")}</ButtonLink>
          <Link href="/websites" className="hero-price">{t("From")}{' '}<Money amount={300} />
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="hero-proof">
          <span>
            <Monitor size={13} />{t("Tailored to your business")}</span>
          <span>
            <Sparkles size={13} />{t("AI-powered. Human-crafted.")}</span>
          <span>
            <Timer size={13} />{t("24h launch possible")}</span>
        </div>
      </section>
      <ClientLogos />
      <div className="gallery-container container">
        <Portfolio compact />
        <div className="gallery-foot">
          <span>{t("Different businesses. The same attention to detail.")}</span>
          <Link href="/work" className="text-link">{t("View all work")}<ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <StarterBundles teaser />
      <section className="intro section container">
        <Eyebrow>{t("Good design shouldn’t be a luxury")}</Eyebrow>
        <h2>{t("You bring the vision.")}<br />{t("We bring the")}{' '}<em>{t("“that’s it.”")}</em>
        </h2>
        <div className="intro-copy">
          <p>{t("You don’t need a big team or a big budget to look like you mean business. You need a website that feels like you—and works for the people you want to reach.")}</p>
          <p>{t("Your brand is more than a logo. It’s the feeling people remember, the words that make your offer clear and the next step that makes sense. We bring those pieces into one modern, custom-built presence—without making you juggle the tools.")}</p>
        </div>
      </section>
      <section className="benefits container">
        <div>
          <span className="benefit-icon">
            <MousePointer2 size={23} />
          </span>
          <h3>{t("Your business. Not a template.")}</h3>
          <p>{t("Designed around your brand, your goals and what your customers actually need.")}</p>
        </div>
        <div>
          <span className="benefit-icon">
            <Layers size={23} />
          </span>
          <h3>{t("Less juggling. More doing.")}</h3>
          <p>{t("We handle the tools, prompts and fine-tuning. You keep your focus on your business.")}</p>
        </div>
        <div>
          <span className="benefit-icon">
            <Heart size={23} />
          </span>
          <h3>{t("Looks good. Stays good.")}</h3>
          <p>{t("Mobile-ready from day one, with ongoing care to keep your website moving with you.")}</p>
        </div>
      </section>
      <section className="approach section container">
        <div className="approach-intro">
          <Eyebrow>{t("The Moodiac way")}</Eyebrow>
          <h2>{t("A little mood.")}<br />{t("A lot of")}{' '}<em>{t("maniac.")}</em>
          </h2>
          <p>{t("Creative about the big picture.")}<br />{t("Obsessive about the little details.")}</p>
          <ButtonLink to="/about">{t("Meet your creative partner")}</ButtonLink>
          <div className="word-definition">
            <b>{t("mood·iac")}</b>
            <span>/ˈmuː.di.æk/ · noun</span>
            <p>{t("Someone a little obsessed with getting your brand’s feeling just right.")}</p>
          </div>
        </div>
        <div className="approach-story">
          <div className="price-teaser">
            <span className="mini-label">{t("PROFESSIONAL DOESN’T HAVE TO MEAN PRICEY.")}</span>
            <div className="big-price">
              <Money amount={300} />
              <span>{t("from")}</span>
            </div>
            <div className="teaser-bottom">
              <b>{t("Small price.")}<br />{t("Serious presence.")}</b>
              <span>{t("A custom website.")}<br />{t("Up to five pages.")}</span>
            </div>
          </div>
          <article className="story-step">
            <span>{t("01 / YOUR VISION")}</span>
            <h3>{t("Tell us where you’re headed.")}</h3>
            <p>{t("Your business, your goals, your pivot point. We turn a complete, approved brief into a clear creative direction—then build on top of it.")}</p>
            <div className="brief-visual">
              <span>{t("My brand should feel…")}</span>
              <b>{t("Confident.")}</b>
              <b>{t("Different.")}</b>
              <b>{t("Like me.")}</b>
            </div>
          </article>
          <article className="story-step">
            <span>{t("02 / OUR OBSESSION")}</span>
            <h3>{t("Smart tools. Real design thinking.")}</h3>
            <p>{t("We use AI for efficiency, not as a substitute for taste. We craft the prompts, juggle the tools and check every detail.")}</p>
            <div className="tools-visual">
              <span>{t("Idea")}</span>
              <ArrowRight size={18} />
              <span className="tools-main">
                <Mark />
                moodiac
              </span>
              <ArrowRight size={18} />
              <span>{t("Your website")}</span>
            </div>
          </article>
          <article className="story-step">
            <span>{t("03 / YOUR NEXT CHAPTER")}</span>
            <h3>{t("From “one day” to online.")}</h3>
            <p>{t("Once your materials and scope are agreed, a 24-hour launch is possible. And we’re here for the updates after that.")}</p>
            <div className="launch-visual">
              <span className="status-dot" />
              <b>{t("Your brand is live.")}</b>
              <span>{t("Ready for what’s next ↗")}</span>
            </div>
          </article>
        </div>
      </section>
      <ClientStory />
      <section className="other-services container">
        <div className="other-symbol">
          <Mark />
        </div>
        <div>
          <Eyebrow>{t("More than websites")}</Eyebrow>
          <h2>{t("Your whole brand,")}<br />{t("in a good mood.")}</h2>
          <p>{t("Branding. Social media. 3D & CGI. Print. Merch. Apps. UI/UX.")}<br />{t("One creative partner for whatever comes next.")}</p>
          <Link href="/services#creative-services" className="text-link">{t("Explore the creative studio")}<ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <BrandReflection />
      <FreeAudit />
      <FAQ />
      <ServiceDirectory compact />
      <ClosingCTA />
    </>
  );
}
