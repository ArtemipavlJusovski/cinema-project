'use client';
import {useState,useRef} from 'react';
import {useRouter} from 'next/navigation';
import Link from 'next/link';
export default function ConfirmBooking({sessionId,seats,method,back}:{sessionId:string;seats:string[];method:string;back:string}){
 const router=useRouter();const [pending,setPending]=useState(false);const [error,setError]=useState('');const lock=useRef(false);
 async function reserve(){if(lock.current)return;lock.current=true;setPending(true);setError('');try{const r=await fetch('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId,seats,method})});const data=await r.json();if(!r.ok)throw new Error(data.error||'Ошибка бронирования');try{const previous=JSON.parse(localStorage.getItem('kinoTickets')||'[]');localStorage.setItem('kinoTickets',JSON.stringify([...new Set([data.id,...(Array.isArray(previous)?previous:[])])].slice(0,30)))}catch{}router.push('/order/success?bookingId='+encodeURIComponent(data.id))}catch(e){setError(e instanceof Error?e.message:'Ошибка сети');lock.current=false;setPending(false)}}
 return <div><button className="kino-button w-full" disabled={pending} onClick={reserve}>{pending?'Сохраняем…':'Забронировать (демо)'}</button>{error&&<p role="alert" className="text-red-400 mt-3">{error}</p>}<Link className="block mt-4 kino-muted" href={back}>← Изменить места</Link></div>
}
