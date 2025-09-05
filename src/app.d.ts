// See https://svelte.dev/docs/kit/types#app.d.ts
import type { Database } from 'better-sqlite3';
import type { schema } from '$lib/server/db/schema';

// for information about these interfaces
declare global {
	namespace App {
		interface Locals {
			db: Database<typeof schema>
		}
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
