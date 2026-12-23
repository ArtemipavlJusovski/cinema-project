'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import type {Booking} from '@/lib/kino-db.mjs';
export default function Page(){const [tickets,setTickets]=useState<Booking[]>([]);const [loaded,setLoaded]=useState(false);
useEffect(()=>{let active=true;async function load(){try{const ids=JSON.parse(localStorage.getItem('kinoTickets')||'[]');const rows=await Promise.all((Array.isArray(ids)?ids:[]).slice(0,30).map(async(id:string)=>{const r=await fetch('/api/tickets/'+encodeURIComponent(id));return r.ok?r.json():null}));if(active)setTickets(rows.filter(Boolean))}catch{}finally{if(active)setLoaded(true)}}void load();return()=>{active=false}},[]);
return <main className="kino-shell"><h1 className="kino-heading">Мои билеты</h1><p className="kino-muted mb-6">Билеты, забронированные в этом браузере. Вход в аккаунт не требуется.</p>{!loaded?<p>Загрузка…</p>:tickets.length===0?<p>Пока нет билетов. <Link href="/movies" className="text-red-400">Выбрать фильм</Link></p>:<div className="space-y-4">{tickets.map(t=><Link key={t.id} className="kino-card block" href={'/order/success?bookingId='+t.id}><h2 className="text-xl font-bold">{t.title}</h2><p>{t.date} · {t.time} · {t.seats.join(', ')}</p><p className="kino-muted">{(t.total_cents/100).toFixed(2)} € · Демо-бронь</p></Link>)}</div>}</main>}
