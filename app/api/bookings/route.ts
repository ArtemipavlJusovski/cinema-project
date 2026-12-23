import {NextResponse} from 'next/server';
import {createBooking,BookingError} from '@/lib/kino-db.mjs';
export const runtime='nodejs';
export async function POST(req:Request){let body;try{body=await req.json()}catch{return NextResponse.json({error:'Некорректный JSON'},{status:400})}
try{return NextResponse.json(createBooking(body),{status:201})}catch(e){if(e instanceof BookingError)return NextResponse.json({error:e.message},{status:e.status});console.error('Booking failed',e);return NextResponse.json({error:'Не удалось сохранить бронь'},{status:500})}}
