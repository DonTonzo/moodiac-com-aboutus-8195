// Runable referral content. Facts sourced from runable.com (pricing, FAQ,
// small-business solutions) and Runable's app store listings on 14 Nov 2026.
export const runableReferralUrl = 'https://runable.com/?refer_code=HV6BPB';
export const runableQr = '/images/runable/runable-referral-qr.svg';

export const runableEquation: [string, string, string][] = [
  ['Dream outcome', 'Finished work, not drafts.', 'A live website, a ready deck, a sent quote. Not a chat reply you still have to turn into something.'],
  ['Likelihood', 'Proof you can click.', 'This website was built and verified with Runable, under Moodiac’s creative direction. Runable reports 500,000+ users and top results on four industry benchmarks.'],
  ['Time', 'Today, not next quarter.', 'One prompt starts the whole job: research, build, check, deliver. Scheduled tasks keep it running while you sleep.'],
  ['Effort', 'Plain words. One login.', 'No tool juggling, no prompt course. It asks what it needs to know, then gets on with it.'],
];

export const runableStack: [string, string][] = [
  ['Websites & apps', 'Database, analytics, Stripe payments, free subdomain, iOS and Android builds.'],
  ['Slides & carousels', 'Pitch decks, reports and social posts, ready to present or publish.'],
  ['Images & video', 'Visuals, product shots and clips from a sentence.'],
  ['Research & documents', 'Deep research, briefs, summaries and spreadsheets.'],
  ['Ads with Grow', 'Draft and manage ad campaigns from the same chat.'],
  ['Notetaker & Flow', 'Meeting notes recorded for you. Dictate into any app.'],
  ['3,000+ plugins', 'Gmail, Sheets, your calendar and the tools you already use.'],
  ['Scheduled tasks', 'Weekly reports, reminders and follow-ups that run on their own.'],
  ['Your assistant, everywhere', 'Slack, Microsoft Teams, Telegram, iMessage and Discord.'],
  ['Leading AI models', 'Top models from OpenAI, Anthropic and others, matched to each job.'],
];

export const runableJobs: [string, string][] = [
  ['A site that takes bookings', 'Hours, services, prices and a booking form that lands in your inbox.'],
  ['Quotes out the same day', 'Job details in. An itemised, branded PDF out.'],
  ['Follow-ups that actually happen', 'It tracks who never replied and sends the second message.'],
  ['Invoices and polite chasing', 'See what’s unpaid and send the reminder on day 14.'],
  ['Found by people nearby', 'Local listings, service pages and review requests.'],
  ['Monday-morning numbers', 'One page: what came in, what went out, what’s still owed.'],
];

export const runablePlans: { name: string; price: string; period: string; credits: string; detail: string; badge?: string }[] = [
  { name: 'Free', price: '$0', period: 'forever', credits: '1,500 credits every day', detail: 'Websites, slides, images, documents, research and 3,000+ plugins.' },
  { name: 'Pro', price: '$20', period: 'per month', credits: '25,000 credits monthly + 1,500 daily', detail: 'Adds video, 100+ curated workflows and your assistant in Slack, Teams, Telegram, iMessage and Discord.', badge: 'Most popular' },
  { name: 'Max', price: '$100', period: 'per month', credits: '150,000 credits monthly + 1,500 daily', detail: 'For heavy, daily production work across the whole business.' },
];

export const runableFaqs: [string, string][] = [
  ['Is it really free to start?', 'Yes. The free plan includes 1,500 credits every day, up to 15,000 a month. Paid plans are optional, and you can upgrade, downgrade or cancel from the pricing page.'],
  ['What is a credit?', 'Credits measure the work the agent does. Bigger jobs use more. Your balance and usage are always visible in the app.'],
  ['Do I need technical skills?', 'No. Describe what you want in plain words. Runable asks clarifying questions, then plans, builds and delivers.'],
  ['What about my data?', 'Runable states that it does not train on your content. As with any tool, share only what the job needs.'],
  ['Why do you recommend it?', 'Because we use it for real work—this website included. It’s a referral link: Moodiac may receive credits or a commission, at no extra cost to you. We’d recommend it either way.'],
];
