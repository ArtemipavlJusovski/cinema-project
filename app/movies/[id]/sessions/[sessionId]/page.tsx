import {notFound} from 'next/navigation';
import {getSession} from '@/lib/kino-db.mjs';
import BookingSeats from '@/components/BookingSeats';
export const dynamic='force-dynamic';
export default async function Page({params}:{params:Promise<{id:string;sessionId:string}>}){const {id,sessionId}=await params;const session=getSession(sessionId);if(!session||session.movie_id!==id)notFound();return <BookingSeats session={session}/>}
