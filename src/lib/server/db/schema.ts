import { sqliteTable, integer } from 'drizzle-orm/sqlite-core';

export const user = sqliteTable('potion', {
	id: integer('id').primaryKey(),
	nom: integer('age'),
	visibilite : integer({ mode : 'boolean'})
});
