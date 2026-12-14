import { localizePrices } from './currency';
import { socialLinks } from './socials';
import { services, getService } from './services';
import { translations } from './translations';
import { serviceTranslations } from './service-translations';
import { portfolioTranslations } from './portfolio-translations';
import { runableTranslations } from './runable-translations';
import { trustTranslations } from './trust-translations';
import { toolboxTranslations } from './toolbox-translations';
import { aiServicesTranslations } from './ai-services-translations';
import { domIntelCopy, domIntelPath } from './dom-intel-copy';

export type SiteLanguage = 'en' | 'de' | 'el';
export const siteOrigin = 'https://moodiac.com';
export const languages: SiteLanguage[] = ['en','de','el'];
export const coreSeo: Record<string, {title:string;description:string}> = {
  '/': {title:'Web Design, Branding & Creative Services | Moodiac',description:'Human-directed web design, branding, AI content and marketing for small businesses. Websites from €300/$300. Based in Germany, working internationally.'},
  '/websites': {title:'Small Business Website Design & Brand Packages | Moodiac',description:'Compare website and brand starter packages: Website €300/$300, Brand Kickstart €499/$499 and Full Brand Launch €799/$799. Defined scopes; care separate.'},
  '/work': {title:'Work: Brand Identity, Websites & Creative Concepts | Moodiac',description:'Explore eight Moodiac projects: brand identities, websites and visual storytelling, with client work and creative concepts clearly distinguished.'},
  '/about': {title:'About Moodiac | Independent Creative Studio in Germany',description:'Meet the thinking behind Moodiac: independent creative experience, human-led AI and selected branding and website projects. Aschheim, Germany; working worldwide.'},
  '/start': {title:'Plan Your Branding, Website or Marketing Project | Moodiac',description:'Choose services, explore your starting scope and send a project enquiry to Moodiac. Clear deliverables, separate extras and an agreed brief before work begins.'},
  '/ai-toolkit': {title:'Runable: The AI Agent We Build With | Moodiac',description:'Why Moodiac uses Runable for websites, slides, research, content and ads. Start free with 1,500 daily credits—or let Moodiac build it for you. Referral link.'},
  [domIntelPath]: {title: domIntelCopy.en.title, description: domIntelCopy.en.description},
  '/imprint': {title:'Imprint | Moodiac',description:'Legal information for Antonios Fourkiotis · moodiac, Martin-Festl-Ring 7, 85609 Aschheim, Germany.'},
  '/privacy': {title:'Privacy Policy | Moodiac',description:'How Moodiac handles your data: hosting, cookieless statistics, contact enquiries and your rights under the GDPR.'},
  '/terms': {title:'Terms and Conditions | Moodiac',description:'Terms for Moodiac design, web, content and marketing services: scope, payment, rights of use, liability and withdrawal.'},
  '/services': {title:'Branding, Website, Content & Marketing Services | Moodiac',description:'Compare standalone branding, website redesign, social content, AI production, SEO, copywriting, email and advertising. Clear starting prices and defined deliverables.'}
};
export const seoText = (text:string, language:SiteLanguage) => localizePrices(rawSeoText(text, language), 'EUR');
const rawSeoText = (text:string, language:SiteLanguage) => language === 'en' ? text : portfolioTranslations[language][text] ?? trustTranslations[language][text] ?? toolboxTranslations[language][text] ?? aiServicesTranslations[language][text] ?? runableTranslations[language][text] ?? serviceTranslations[language][text] ?? translations[language][text] ?? text;
export function parseSitePath(path:string) {
  const clean = path.split('?')[0]!.replace(/\/$/, '') || '/';
  const match = clean.match(/^\/(en|de|el)(?=\/|$)/);
  const language = (match?.[1] ?? 'en') as SiteLanguage;
  return {language, route: clean.replace(/^\/(en|de|el)(?=\/|$)/,'') || '/', localized: !!match};
}
export const pagePaths = languages.flatMap(language => [...Object.keys(coreSeo), ...services.map(service=>`/services/${service.slug}`)].map(route=>`/${language}${route==='/'?'':route}`));
export const localizedPath = (language:SiteLanguage, route:string) => `/${language}${route==='/'?'':route}`;
export function legacyRedirect(path: string, search = '') {
  const { language, route } = parseSitePath(path);
  return route === '/creative' ? localizedPath(language, '/services') + search : null;
}
export function getSeo(path:string) {
  const {language,route} = parseSitePath(path);
  const service = getService(route.replace('/services/',''));
  const isDomIntel = route === domIntelPath;
  const core = isDomIntel ? domIntelCopy[language] : coreSeo[route];
  const known = !!(core || service);
  const translate = (s:string) => seoText(s,language);
  const title = service ? `${translate(service.title)} | Moodiac` : core ? (isDomIntel ? core.title : translate(core.title)) : `${translate('Page not found')} | Moodiac`;
  const intro = service ? translate(service.intro) : core ? (isDomIntel ? core.description : translate(core.description)) : translate('This page does not exist. Explore Moodiac services instead.');
  const description = intro.length > 175 ? intro.slice(0,172).replace(/\s+\S*$/,'')+'…' : intro;
  const url=siteOrigin+localizedPath(language,route);
  const organization = {'@type':'Organization','@id':siteOrigin+'/#organization',name:'Moodiac',url:siteOrigin,email:'info@moodiac.com',logo:siteOrigin+'/moodiac.svg',sameAs:socialLinks.map(social=>social.url),founder:{'@type':'Person',name:'Adonis Fourkiotis'}};
  const graph: Record<string,unknown>[] = [organization, {'@type':'WebPage','@id':url+'#page',url,name:title,description,inLanguage:language,isPartOf:{'@type':'WebSite','@id':siteOrigin+'/#website',url:siteOrigin,name:'Moodiac'},about:{'@id':organization['@id']}}];
  if (isDomIntel) graph.push({'@type':'SoftwareApplication','@id':url+'#software',name:'DOM Intel',description,url,applicationCategory:'DeveloperApplication',publisher:{'@id':organization['@id']}});
  if(service) {
    graph.push({'@type':'Service','@id':url+'#service',name:translate(service.title),serviceType:translate(service.title),description:translate(service.intro),url,provider:{'@id':organization['@id']},offers:service.offers.map(offer=>({'@type':'Offer',name:translate(offer.name),description:translate('Starting prices & agreed deliverables')+': '+translate(offer.scope)+' '+translate(offer.excludes),url:siteOrigin+localizedPath(language,'/start')+'?service='+encodeURIComponent(offer.name),priceCurrency:'EUR',price:offer.price,priceSpecification:{'@type':'UnitPriceSpecification',price:offer.price,priceCurrency:'EUR',unitText:translate(offer.monthly?'per month':'one-time')}}))});
    graph.push({'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:translate('Home'),item:siteOrigin+localizedPath(language,'/')},{'@type':'ListItem',position:2,name:translate('All services'),item:siteOrigin+localizedPath(language,'/services')},{'@type':'ListItem',position:3,name:translate(service.title),item:url}]});
  }
  return {language,route,title,description,url,known,graph:{'@context':'https://schema.org','@graph':graph},alternates:languages.map(lang=>({language:lang,url:siteOrigin+localizedPath(lang,route)}))};
}
const escape = (text:string) => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function seoHead(path:string) {
  const seo=getSeo(path);
  return `<title>${escape(seo.title)}</title><meta name="description" content="${escape(seo.description)}"><meta name="robots" content="noindex, follow"><link rel="canonical" href="${escape(seo.url)}">${seo.known?seo.alternates.map(alt=>`<link rel="alternate" hreflang="${alt.language}" href="${alt.url}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${siteOrigin+localizedPath('en',seo.route)}">`:''}<meta property="og:title" content="${escape(seo.title)}"><meta property="og:description" content="${escape(seo.description)}"><meta property="og:url" content="${escape(seo.url)}"><meta property="og:locale" content="${({en:'en_US',de:'de_DE',el:'el_GR'})[seo.language]}"><meta name="twitter:title" content="${escape(seo.title)}"><meta name="twitter:description" content="${escape(seo.description)}"><script type="application/ld+json" id="moodiac-schema">${JSON.stringify(seo.graph).replaceAll('<','\\u003c')}</script>`;
}
export function injectSeo(html:string,path:string) {
  const stripped=html.replace(/<title>[\s\S]*?<\/title>/g,'').replace(/<meta\s+[^>]*(?:name="(?:description|robots|twitter:title|twitter:description)"|property="(?:og:title|og:description|og:url|og:locale)")[^>]*>/g,'').replace(/<link\s+[^>]*rel="(?:canonical|alternate)"[^>]*>/g,'').replace(/<script[^>]*id="moodiac-schema"[\s\S]*?<\/script>/g,'');
  return stripped.replace(/<html[^>]*>/,'<html lang="'+getSeo(path).language+'">').replace('</head>',seoHead(path)+'</head>');
}