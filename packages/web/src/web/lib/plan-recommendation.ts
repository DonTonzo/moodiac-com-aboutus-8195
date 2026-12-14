import { newOffers } from './services';
export const serviceOptions = ['Website', 'Brand Kickstart', 'Full Brand Launch', ...newOffers.map(offer=>offer.name), 'Brand identity', 'Graphic & visual design', 'Print design', 'Apps & UI/UX', 'Web, mobile or desktop app', 'Presentation or report', 'AI agent or automation', 'Content piece', 'Social media & digital marketing', '3D & CGI', 'Merchandise', 'Copywriting & content', 'Free brand audit', 'Monthly care', 'Annual care', 'Something else'];
export type Needs = { pages: number; identity: boolean; cards: boolean; social: boolean; shop: boolean; custom: boolean };
export function recommendPlan(services: string[], needs: Needs) {
  const wantsWeb = services.some((s) => ['Website', 'Website revamp', 'Brand Kickstart', 'Full Brand Launch'].includes(s));
  const identity = needs.identity || services.some((s) => ['Brand identity', 'Brand Kickstart', 'Full Brand Launch'].includes(s));
  const full = services.includes('Full Brand Launch');
  let name: string | null = null;
  let amount: number | null = null;
  if (wantsWeb) {
    if (full || needs.cards || needs.social || (identity && needs.pages > 1)) { name = 'Full Brand Launch'; amount = 799; }
    else if (identity) { name = 'Brand Kickstart'; amount = 499; }
    else { name = 'Website'; amount = 300; }
  }
  const extras = services.filter((s) => !['Website', 'Website revamp', 'Brand Kickstart', 'Full Brand Launch', 'Monthly care', 'Annual care', 'Free brand audit'].includes(s) && !(s === 'Brand identity' && !!name && name !== 'Website'));
  const offerEstimates = newOffers.filter(offer => services.includes(offer.name) && offer.name !== 'Website revamp');
  if (services.includes('Website revamp')) extras.push('Migration, redirects and integrations: assessed separately');
  if (needs.pages > 5 && wantsWeb) extras.push('Pages beyond five');
  if (needs.shop) extras.push('E-commerce / shop');
  if (needs.custom) extras.push('Custom integrations or app features');
  const care = services.includes('Annual care') ? 'Annual care' : services.includes('Monthly care') ? 'Monthly care' : null;
  return { name, amount, extras: [...new Set(extras)], offerEstimates, care, audit: services.includes('Free brand audit') };
}