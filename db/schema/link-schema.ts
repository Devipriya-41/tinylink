import { pgTable, text, timestamp, integer, varchar, serial } from 'drizzle-orm/pg-core';

export const links = pgTable('links', {
  id: serial('id').primaryKey(),
  code: varchar('code', { length: 8 }).unique().notNull(),
  originalUrl: text('original_url').notNull(),
  clicks: integer('clicks').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  lastClicked: timestamp('last_clicked'),
});

export type Link = typeof links.$inferSelect;
export type NewLink = typeof links.$inferInsert;