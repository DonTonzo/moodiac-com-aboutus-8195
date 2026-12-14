import { z } from 'zod';
import { ORPCError } from '@orpc/server';
import { eq, and, gte, sql } from 'drizzle-orm';
import { createHmac, randomUUID } from 'node:crypto';
import { base } from '../__core/app';
import { db } from '../database';
import { enquiries, contactAttempts } from '../database/schema';
import { notifyLead } from '../services/contact-email';

const languages = z.enum(['en', 'de', 'el']);
const inputSchema = z.object({
  requestId: z.string().uuid(), token: z.string().max(300),
  name: z.string().trim().min(2).max(100), email: z.email().max(200),
  company: z.string().trim().max(200).default(''),
  message: z.string().trim().min(10).max(4000),
  services: z.array(z.string().trim().min(1).max(100)).max(20),
  details: z.string().max(12000).default(''),
  language: languages, source: z.enum(['main', 'footer']),
  consent: z.literal(true), website: z.string().max(200).default(''),
});
function secret() {
  if (!process.env.BETTER_AUTH_SECRET) throw new ORPCError('INTERNAL_SERVER_ERROR');
  return process.env.BETTER_AUTH_SECRET;
}
function sign(value: string) { return createHmac('sha256', secret()).update(value).digest('hex'); }
function issueToken() {
  const value = `${Date.now()}.${randomUUID()}`;
  return `${value}.${sign(value)}`;
}
function validToken(token: string) {
  const [time, nonce, signature] = token.split('.');
  const age = Date.now() - Number(time);
  return !!nonce && signature === sign(`${time}.${nonce}`) && age >= 1500 && age <= 7200000;
}
export const leads = {
  prepare: base.handler(() => ({ token: issueToken() })),
  submit: base.input(inputSchema).handler(async ({ input, context }) => {
    const origin = context.headers.get('origin');
    const host = context.headers.get('host');
    let allowed = false;
    try {
      const url = new URL(origin ?? '');
      const configured = process.env.WEBSITE_URL ? new URL(process.env.WEBSITE_URL).origin : '';
      allowed = url.host === host || [configured, 'https://moodiac.com', 'https://www.moodiac.com'].includes(url.origin);
    } catch { /* Reject malformed or absent origins. */ }
    if (!allowed) throw new ORPCError('FORBIDDEN');
    if (input.website || !validToken(input.token)) throw new ORPCError('BAD_REQUEST', { message: 'Please reload the form and try again.' });
    const [existing] = await db.select({ id: enquiries.id, notification: enquiries.notification }).from(enquiries).where(eq(enquiries.id, input.requestId));
    if (existing) return { id: existing.id, accepted: true, notification: existing.notification };
    // Do not trust client-supplied IP headers for the limiter. Limits are persistent by email
    // plus a global abuse ceiling; production can add edge CAPTCHA/IP limits later.
    const email = input.email.toLowerCase();
    const bucket = sign(email);
    const since = new Date(Date.now() - 3600000);
    const [rate] = await db.select({ count: sql<number>`count(*)` }).from(contactAttempts).where(and(eq(contactAttempts.bucket, bucket), gte(contactAttempts.createdAt, since)));
    const [global] = await db.select({ count: sql<number>`count(*)` }).from(contactAttempts).where(gte(contactAttempts.createdAt, new Date(Date.now() - 600000)));
    if ((rate?.count ?? 0) >= 5 || (global?.count ?? 0) >= 100) throw new ORPCError('TOO_MANY_REQUESTS', { message: 'Please try again later.' });
    await db.insert(contactAttempts).values({ id: randomUUID(), bucket });
    await db.insert(enquiries).values({
      id: input.requestId, name: input.name, email, company: input.company,
      message: input.message, services: JSON.stringify(input.services), details: input.details,
      language: input.language, source: input.source, consentAt: new Date(), notification: 'pending',
    });
    const notification = await notifyLead({ ...input, email });
    await db.update(enquiries).set({ notification }).where(eq(enquiries.id, input.requestId));
    return { id: input.requestId, accepted: true, notification };
  }),
};