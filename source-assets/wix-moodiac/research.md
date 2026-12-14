# Wix site research: moodiac.wixsite.com/moodiac

Crawled 14 Nov 2026. 76 pages, 296 Moodiac-owned images. Nothing below is on moodiac.com yet. It all waits for your approval.

**Where everything is**
- Page text and metadata: `source-assets/wix-moodiac/pages/<slug>.json` (`python3 show.py <slug>` prints clean text)
- Full-page screenshots: `source-assets/wix-moodiac/shots/<slug>.png`
- Images, web-ready (WebP, max 2000 px, 55 MB): `source-assets/wix-moodiac/images/<group>/`
- Images, untouched Wix originals (666 MB, kept outside the app so deploys stay light): `/home/user/moodiac-wix-originals/<group>/`
- Image index (group, file, source page, alt text, original URL): `images/manifest.csv`

**How I judged it.** Each item was rated on two things: does it bring in leads or build trust, and does it fit "less is more"? Anything that brings legal risk, contradicts current pricing or reads as filler is marked Skip, even when it's on-brand.

---

## Implementation status (14 Nov 2026)
- **Done:** A1 logo strip (Home) · A2 timeline + B6 archive images (About) · Team section (About) · A3 footer socials + JSON-LD `sameAs` · B2 "remote clients" FAQ.
- **Skipped:** A4 (logo strip covers it) · B1 (existing 4-question reflection is enough) · B2 "what to send" (already in FAQ) · B3 (care FAQ covers in/out of scope) · B4 (Gutekunst text already says still in use) · B5 (no blog).
- Instagram handle `moodiac.ai` could not be verified (HTTP 429); Facebook verified.

## 1. Recommended: Add

| # | Item | Source | Assets | Already on moodiac.com? | Why it earns a place | Risk / condition |
|---|---|---|---|---|---|---|
| A1 | **"Trusted by" logo strip** with 9 client marks: The Burger Rules, causeiamworthit, eta motors, Gutekunst, hg medical, Bavarian Bachata Congress, Natural Recovery (Steffi Stitz), Peter-Paul Rocks, tonzobeast | `/about-1`, `/` | `images/logos/*.webp` (white marks on transparent, small: 124 px display, originals larger) | No | This is the fastest trust signal there is. Placed under the hero or above pricing, it answers "who have they worked for?" in about a second. | **Needs permission to show each logo.** We'd show only marks of real, finished work. hg medical and Natural Recovery have no case study, so you need to confirm they were real projects. |
| A2 | **Founder story, condensed into a 5-step timeline**: 2005 the name Moodiac is born at design school → 2009–16 agency years (Munique Creative Studios / Althammer) and 5 years of Siller CGI → 2010 Gutekunst CI, "still in use a decade later" → 2022 restart → today: AI-assisted, human-directed studio | `/story`, `/adonis` | `archive-work/` (2007 concept car, Siller renders, Gutekunst) | Partly. The About page has the "mood·iac" wordplay and "why we do this", but no history | Real history beats claims. "Since 2005" and "a CI still used 10+ years later" are concrete proof. It fits on About as one short section. | Keep agency-era work credited to the agency (see Q4). Drop the "global global companz" typo and all hype. |
| A3 | **Social links** (Instagram `instagram.com/moodiac.ai`, Facebook `facebook.com/moodiacagency`) in the footer | `/` footer | – | No | You want social growth, and the site currently sends nobody there. | The handles still say **moodiac.ai**. Confirm they're active, or whether you're renaming them to match moodiac.com. |
| A4 | **Three more Hall-of-Fame names** as small "also worked with" mentions (no case pages): Straw Hat Café Corfu (menus, from 2023), Bavarian Bachata Congress (logo + social campaign, 2024), The Burger Rules | `/about`, portfolio pages | `portfolio-strawhat/` (6 menu pages), `portfolio-bbc/` (52 IG posts/reels/FB covers), `home/` (burger key visual) | No | They show range (hospitality, events, food) and back up the logo strip. BBC also has strong social-media proof, which matters because you sell that service. | Only with client OK. BBC shows real dancers' faces, so get permission before using any photos with people. |

## 2. Recommended: Adapt (reuse the idea, rewrite the copy)

| # | Item | Source | Assets | Already on site? | Proposal | Risk |
|---|---|---|---|---|---|---|
| B1 | **Brand self-evaluation** (10-question quiz plus a lead form) | `/questionaire`, `/copy-of-brand-self-evaluation` | – | Partly. "Four questions, a clearer next step" (BrandReflection) already exists and keeps answers on the device | Keep the 4 questions. Optionally add 2 of the strongest Wix questions ("Do customers perceive your brand the way you intend?", "Satisfaction with your website 1–10") and an **optional** "send me my result" CTA into the existing enquiry flow. | Don't add a long form wall. Long forms convert worse, and today's version is GDPR-light by design. |
| B2 | **Support FAQ items**: "Can you work with clients outside Athens and Munich?", "What do you need from me to start?", "Do you use AI in your work?", "How do you handle revisions?", "What if I need changes after completion?" | `/support` | – | Mostly. FAQ and care plans already exist | Add the 2 that aren't covered yet: *remote clients* and *what we need from you to start*. Both remove friction before someone enquires. | Answers on Wix are hidden in accordions. Write new answers that match current packages. |
| B3 | **"What's included vs. not included" support list** (text tweaks, image swaps, small style changes vs. new pages, rebrands, custom dev) | `/support` | – | Partly, in care plans | Use it as a plain "included / not included" list on the care plans. That prevents scope disputes. | Wix promised "1 year free support" in every package. **Don't carry that over**: it conflicts with current care pricing. |
| B4 | **Gutekunst longevity proof**: CI, website and booklet from May 2010 | `/portfolio-collections/.../gutekunst`, `/story` | `archive-work/the-gutekunst-logo-and-web-design...webp` | Yes, as a project | Add one line to the Gutekunst project: "Identity created 2010, still in use" (if true today). | Check that it really is still in use. |
| B5 | **Blog topics** (3 posts from Mar 2024: social content, AI web design, AI in graphic design) | `/blog` | 3 cover images (Wix stock, so Skip) | No blog | Don't bring the posts over: they're generic AI-era filler and the Wix version is paywalled. Use the topics as **social-post ideas** or later SEO articles written fresh. | Duplicate or weak content hurts SEO and credibility. |
| B6 | **3D / CGI archive**: Siller renders, the 2007 concept car, the "Moodiac Automotive" cars (Monzano, Rio Vista, Inferno, Luxurio), ORION hotel | `/copy-of-work`, `/story`, Siller page | `archive-work/` (73), `portfolio-siller/` (41) | Siller yes (4 images) | Optional "From the archive" strip on the Siller project or About, with 4–6 of the best renders. It proves craft depth. | BMW Z4 renders show a trademarked car. Label them as personal studies, not BMW client work, or skip them. |

## 3. Recommended: Skip

| Item | Source | Why skip |
|---|---|---|
| Old package prices: $ home cards, € plans-pricing (Launch Pro €999 … Premium €15,000), €80/€120 booking services, €800 logo | `/`, `/plans-pricing`, `/book-online`, `/branding` | They conflict with the current pricing system and currency logic. Showing two price lists kills trust. |
| Results numbers: "+25 % bookings", "+30 % sign-ups", "+35 % engagement", "+40 % inquiries", "+50 % lead generation", "+20 % foot traffic", "+25 % B2B partnerships" | `/copy-of-work` | No source data. This looks AI-written. Unverifiable performance claims are a legal (UWG) and credibility risk. Use them only if a client confirms real numbers. |
| Lean Six Sigma / DMAIC process | `/process` | It sets a quality-management bar the studio can't document, and it's off-brand for "less is more". The current 5-step process already covers the useful part. |
| Fear copy: "being average is a death sentence", "competitors are eating your lunch", "If you're okay with mediocrity and eventual failure…" | `/branding`, `/services` | It's aggressive and repeats the same idea. It also clashes with the warm, honest tone of the current site. |
| Repeated "leaky bucket" paragraph under every service | `/copy-of-services` | It's copy-paste filler. |
| "Free copy written for you" / "free performance audit" offers | `/copy-of-services` | They compete with the single free brand audit and blur the offer. One free entry point converts better. |
| Equity-based collaboration | `/services` | It's risky and attracts the wrong leads. Raise it only on request. |
| Fake team on `/about-1`, Wix template stock (`a3c153_`, `11062b_`, `8bb438_` images, story page photos) | `/about-1`, `/story`, `/book-online` | These are template placeholders, not yours. They're already excluded from the download. |
| AI stock shop (`/ai-stock/*`: anime, burger, christmas, cocktails, halloween, people, psychotherapy, smoothies) | `/ai-stock` | It's a different business model and dilutes the agency positioning. Not downloaded. |
| Members area, loyalty, referral, refer-friends, challenges pages | various | Wix app pages that are empty or template-only. |
| Addresses and phone: Distomou 5 Athens, Vyzantiou 20 Elassona, Martin-Festl-Ring 7, +30 690 604 6331, info@moodiac.ai | booking pages | The current site has its own contact and legal setup. Old addresses may be outdated and would conflict with the imprint. Confirm before reusing any of them. |
| Alex bio hype ("8 years … rising to Quality Manager", "the brain behind the operation") and Lukas Rauhaus | `/alex`, `/story` | The story says Lukas has left. Alex's status is unclear (see Q2). Don't list people who aren't active. |
| "moodiac.ai" branding throughout | everywhere | moodiac.com is the brand now. Mention .ai only where it's historical (credits on client sites). |

## 4. Asset inventory (web-ready copies)

| Group | Files | Content | Use? |
|---|---|---|---|
| `logos/` | 9 | Client marks, white on transparent | **A1** (with permission) |
| `about-team/` | 10 | `adonis-jpg__561a…` (man at laptop), `photo-2024-04-15…` (portrait, black turtleneck: Alex per the About order), phoenix (already used), 4 benefit icons, AI scenes | Team photos only if they're real and you approve (Q3). The icons are Skip: their style differs from the current site. |
| `archive-work/` | 73 | Siller interior/stair renders, 2007 concept car, BMW Z4 studies, Gutekunst, web mockups | **B4, B6** |
| `portfolio-siller/` | 41 | Full Siller render set | B6 (a few) |
| `portfolio-bbc/` | 52 | Bavarian Bachata Congress logo, IG posts and reels, FB covers | **A4** (permission) |
| `portfolio-tonzobeast/` | 16 | Apparel mockups, boxer key visual, merch | Could extend the existing Tonzobeast case |
| `portfolio-altmann/` | 9 | Website sections, logo | Already covered |
| `portfolio-strawhat/` | 6 | Menu pages (One Piece-themed) | **A4** |
| `portfolio-cause/` | 2 | Website screenshot | Already covered |
| `home/`, `services/`, `misc/` | 78 | AI-generated key visuals (robots, kids with graffiti, cartoon business owners) and service tiles | Skip. Different art direction, and generic. |

## 5. Open questions before anything goes live
1. **Logo permission**: may we show the 9 client logos? Remove any that weren't real paid or finished work.
2. **Alex Tsiolakis**: is he still active at Moodiac? Should he be named?
3. **Photos**: are the two About portraits real photos of you and Alex, and may we use them?
4. **BMW / Völkl**: may we mention them? Suggested wording: *"Agency years at Munique Creative Studios, contributing to projects for brands like BMW and Völkl."* That credits the agency and doesn't imply Moodiac was hired directly.
5. **Socials**: are `instagram.com/moodiac.ai` and `facebook.com/moodiacagency` the accounts to promote?
