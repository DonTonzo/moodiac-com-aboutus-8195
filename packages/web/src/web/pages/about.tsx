import { useLanguage } from '../components/language';
import { Eyebrow, ButtonLink, ClosingCTA, Mark, ArrowRight } from "../components/studio";
import { OriginalProcess } from "../components/legacy-content";
import { Portfolio } from "../components/portfolio";
import { MoodiacTimeline, Partners, Team } from "../components/trust";
import { BrandBoard } from "../components/brand-board";
export default function About() {
  const { t } = useLanguage();
  return (
    <>
      <section className="page-hero container">
        <Eyebrow>{t("Meet Moodiac")}</Eyebrow>
        <h1>{t("A little mood.")}<br />{t("A lot of")}{' '}<em>{t("maniac.")}</em>
        </h1>
        <p>{t("We’re here for people building something of their own.")}<br />{t("Especially when the ambition is bigger than the budget.")}</p>
      </section>
      <section className="about-definition container">
        <div className="about-mark">
          <Mark />
        </div>
        <div>
          <span className="mini-label">{t("A MADE-UP WORD. A VERY REAL APPROACH.")}</span>
          <h2>{t("mood·iac")}</h2>
          <p className="pronunciation">/ˈmuː.di.æk/ &nbsp; noun</p>
          <div className="definition-parts">
            <div>
              <b>mood</b>
              <p>{t("The feeling your brand leaves behind.")}</p>
            </div>
            <span>+</span>
            <div>
              <b>-iac</b>
              <p>{t("The slightly obsessive part that won’t settle for “good enough.”")}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="brand-philosophy section container">
        <figure>
          <img src="/images/projects/moodiac-archive-phoenix.webp" alt={t("Original Moodiac visual exploration depicting a vivid phoenix emerging against a dark, flowing background")} width={1456} height={816} loading="lazy" />
        </figure>
        <div>
          <Eyebrow>{t("Feeling first. Clarity always.")}</Eyebrow>
          <h2>{t("From scattered ideas")}<br />{t("to a clear direction.")}</h2>
          <p>{t("A brand isn’t just a logo or a catchy line. It’s the impression left by every detail: how you look, what you say and how easy you make the next step.")}</p>
          <p>{t("You may arrive with a folder of references, a half-formed idea or a business ready for a new chapter. We find the thread, shape a direction and make the pieces work together.")}</p>
          <ul><li>{t("A brand you’re proud to share.")}</li><li>{t("An offer people can understand.")}</li><li>{t("Useful design across screen and print.")}</li></ul>
        </div>
      </section>
      <MoodiacTimeline />
      <Team />
      <Partners />
      <section className="brand-showcase section container" aria-labelledby="moodiac-brand-heading">
        <div className="section-heading">
          <div>
            <Eyebrow>{t("Our identity, explored")}</Eyebrow>
            <h2 id="moodiac-brand-heading">{t("One mark.")}<br />{t("A world of possibilities.")}</h2>
          </div>
          <p>{t("The original monogram, violet and mint.")}<br />{t("An own-brand exploration from logo to everyday touchpoints.")}</p>
        </div>
        <BrandBoard
          name="Moodiac"
          image="moodiac-brand-board"
          alt={t("Moodiac brand-kit board showing the original geometric monogram, moodiac.com logo variations, violet, white and mint palette, Poppins typography, icons, patterns, business-card and laptop mockups, and brand personality")}
        >{t("One distinctive monogram. Violet, mint and a clear visual rhythm across print, screens and everyday brand touchpoints.")}</BrandBoard>
      </section>
      <section className="about-story narrow section">
        <Eyebrow>{t("Why we do this")}</Eyebrow>
        <h2>{t("Your first website shouldn’t")}<br />{t("be your first compromise.")}</h2>
        <p className="large-copy">{t("Starting a business takes enough courage. Looking professional shouldn’t take your entire budget, too.")}</p>
        <p>{t("That’s the idea behind Moodiac. We create modern, good-looking websites and thoughtful brand design for small businesses, independent professionals and brands just getting started.")}</p>
        <p>{t("Your business is unique, and so are your challenges. That’s why we offer tailored creative solutions shaped around your audience and goals—from branding to digital experiences, on screen and beyond. Clearer communication comes before louder promises.")}</p>
        <p>{t("We’ve chosen a smarter way of working: AI-assisted tools, human direction and a healthy obsession with the result. It means less time spent wrestling software—and more attention on what makes your business yours.")}</p>
        <ButtonLink>{t("Let’s talk about your business")}</ButtonLink>
      </section>
      <section className="ai-section container">
        <div>
          <Eyebrow>{t("Tools in our hands. Not in yours.")}</Eyebrow>
          <h2>{t("AI-powered.")}<br />{t("Human-crafted.")}<br />
            <em>{t("You-focused.")}</em>
          </h2>
        </div>
        <div>
          <p>{t("We’re open about how we work. AI helps us move faster and explore more. It doesn’t decide what your brand should be.")}</p>
          <p>{t("We do the tool juggling, prompt crafting and quality checking. You bring your goals and your knowledge of your business. Together, we make something that feels right.")}</p>
          <div className="ai-flow">
            <span>{t("Your vision")}</span>
            <ArrowRight />
            <Mark />
            <ArrowRight />
            <span>{t("Your brand")}</span>
          </div>
        </div>
      </section>
      <section className="values section container">
        <div className="section-heading">
          <div>
            <Eyebrow>{t("What you can expect")}</Eyebrow>
            <h2>{t("Small team energy.")}<br />{t("Serious care.")}</h2>
          </div>
        </div>
        <div className="values-grid">
          <article>
            <span>01</span>
            <h3>{t("On your level.")}</h3>
            <p>{t("No jargon, no mystery process. We listen, ask the useful questions and keep you in the loop.")}</p>
          </article>
          <article>
            <span>02</span>
            <h3>{t("Made for your reality.")}</h3>
            <p>{t("Your budget, your timeline, your business. A tailored approach instead of a package you don’t need.")}</p>
          </article>
          <article>
            <span>03</span>
            <h3>{t("Here for what’s next.")}</h3>
            <p>{t("Launch isn’t goodbye. Our care plan keeps your website growing with your business.")}</p>
          </article>
        </div>
      </section>
      <OriginalProcess />
      <section id="selected-work" className="section container">
        <div className="section-heading">
          <div>
            <Eyebrow>{t("The experience, in the work")}</Eyebrow>
            <h2>{t("More than a new name.")}<br />{t("A body of work.")}</h2>
          </div>
          <p>{t("Selected work and new brand directions.")}<br />{t("Identity, websites and visual storytelling.")}</p>
        </div>
        <Portfolio compact selection={[0, 1, 6, 5]} />
        <div className="work-preview-link"><ButtonLink to="/work">{t("View all work")}</ButtonLink></div>
      </section>
      <ClosingCTA />
    </>
  );
}
