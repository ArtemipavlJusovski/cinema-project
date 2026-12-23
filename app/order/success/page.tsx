import Link from 'next/link';
import {getBooking} from '@/lib/kino-db.mjs';
import Ticket from '@/components/Ticket';
export const dynamic='force-dynamic';
export default async function Page({searchParams}:{searchParams:Promise<{bookingId?:string}>}){const {bookingId}=await searchParams;const booking=typeof bookingId==='string'?getBooking(bookingId):null;return <main className="kino-shell">{booking?<Ticket booking={booking}/>:<><h1 className="kino-heading">Билет не найден</h1><Link className="kino-button" href="/movies">К фильмам</Link></>}</main>}
