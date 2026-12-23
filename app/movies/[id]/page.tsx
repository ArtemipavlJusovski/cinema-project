import {notFound} from 'next/navigation';
import Link from 'next/link';
import {listMovies,listSessions} from '@/lib/kino-db.mjs';
export const dynamic='force-dynamic';
export default async function MoviePage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const movie=listMovies().find(m=>m.id===id);if(!movie)notFound();
 const sessions=listSessions(id).filter(s=>s.date>=new Date().toISOString().slice(0,10));
 return <main className="kino-shell"><Link className="kino-muted" href="/movies">← Все фильмы</Link><section className="grid md:grid-cols-[250px_1fr] gap-8 mt-6 mb-10"><div className="h-80 rounded-xl bg-cover bg-center bg-zinc-800" role="img" aria-label={movie.title} style={{backgroundImage:movie.poster?`url("${movie.poster}")`:'linear-gradient(135deg,#3b0d1b,#202735)'}}/><div><p className="kino-muted">{movie.genre}</p><h1 className="kino-heading">{movie.title}</h1><p className="max-w-xl kino-muted">{movie.description}</p></div></section><h2 className="text-2xl font-bold mb-4">Доступные сеансы</h2>{sessions.length===0?<p>Нет доступных сеансов.</p>:<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">{sessions.map(s=><Link className="kino-card hover:border-red-500" key={s.id} href={`/movies/${id}/sessions/${encodeURIComponent(s.id)}`}><strong>{s.date} · {s.time}</strong><p className="kino-muted">{(s.price_cents/100).toFixed(2)} € · Выбрать места</p></Link>)}</div>}</main>
}
