import {NextResponse} from 'next/server';
import {getBooking} from '@/lib/kino-db.mjs';
// Demo mode never sends external email. A ticket is available as PDF.
export async function POST(req:Request){
 let body;try{body=await req.json()}catch{return NextResponse.json({error:'Invalid JSON'},{status:400})}
 if(typeof body?.email!=='string'||!/^\S+@\S+\.\S+$/.test(body.email))return NextResponse.json({error:'Email is required'},{status:400});
 if(typeof body.bookingId!=='string'||!getBooking(body.bookingId))return NextResponse.json({error:'Ticket not found'},{status:404});
 return NextResponse.json({error:'Email sending is disabled in the demo; download PDF instead.'},{status:503});
}
