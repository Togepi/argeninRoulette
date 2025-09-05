import { user } from '$lib/server/db/schema'
import  { type  RequestHandler , json } from '@sveltejs/kit';


export const GET : RequestHandler = async ({ locals}) =>  {

    const userList = await locals.db.select().from(user);

    return json(userList)
    
}