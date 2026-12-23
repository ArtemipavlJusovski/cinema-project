import {notFound} from 'next/navigation';
import {requireAdmin} from '@/lib/admin-page';
import {listMovies,listSessions} from '@/lib/kino-db.mjs';
import AddSession from '../AddSessions';
export const dynamic='force-dynamic';
export default async function Page({params}:{params:Promise<{id:string}>}){await requireAdmin();const {id}=await params;const movie=listMovies().find(m=>m.id===id);if(!movie)notFound();return <><h1 className="kino-heading">{movie.title}</h1><AddSession movieId={id}/><h2 className="text-2xl font-bold my-4">Сеансы</h2><ul className="space-y-2">{listSessions(id).map(s=><li className="kino-card" key={s.id}>{s.date} · {s.time} · {(s.price_cents/100).toFixed(2)} €</li>)}</ul></>}
