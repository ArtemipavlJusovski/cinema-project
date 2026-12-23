import {NextResponse} from 'next/server';
import {getBooking} from '@/lib/kino-db.mjs';
export const dynamic='force-dynamic';
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){const booking=getBooking((await params).id);return booking?NextResponse.json(booking):NextResponse.json({error:'Билет не найден'},{status:404})}
