import {NextResponse} from 'next/server';
import {getSession} from '@/lib/kino-db.mjs';
export const dynamic='force-dynamic';
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){const session=getSession((await params).id);return session?NextResponse.json(session):NextResponse.json({error:'Сеанс не найден'},{status:404})}
