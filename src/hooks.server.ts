// src/hooks.server.ts
import type { Handle } from '@sveltejs/kit';
import {db} from '$lib/server/db/index';

export const handle: Handle = async ({ event, resolve }) => {
  event.locals.db = db;
  return resolve(event);
};
