import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core';

export const enquiries = sqliteTable('moodiac_enquiries', {
  id: text('id').primaryKey(), name: text('name').notNull(), email: text('email').notNull(),
  company: text('company').notNull(), message: text('message').notNull(),
  services: text('services').notNull(), details: text('details').notNull(),
  language: text('language').notNull(), source: text('source').notNull(),
  notification: text('notification').notNull().default('pending'),
  consentAt: integer('consent_at', { mode: 'timestamp' }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

export const contactAttempts = sqliteTable('moodiac_contact_attempts', {
  id: text('id').primaryKey(), bucket: text('bucket').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
}, (table) => [index('contact_bucket_time').on(table.bucket, table.createdAt)]);

/**
 * Define your database schema here, then apply it with `bun run db:push`
 * (from packages/web). Re-export any generated schema from this file
 * (e.g. Better Auth's auth-schema.ts) so drizzle generates complete migrations.
 * Table patterns and conventions: skills/app/references/api.md
 */
