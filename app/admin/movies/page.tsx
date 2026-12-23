import {requireAdmin} from '@/lib/admin-page';
import {listMovies} from '@/lib/kino-db.mjs';
import Link from 'next/link';
export const dynamic='force-dynamic';
export default async function Page(){await requireAdmin();return <><h1 className="kino-heading">Фильмы</h1><Link className="kino-button mb-5" href="/admin/movies/add">Добавить фильм</Link><div className="space-y-3">{listMovies().map(m=><Link className="kino-card block" key={m.id} href={'/admin/movies/'+m.id}><strong>{m.title}</strong><p className="kino-muted">{m.genre}</p></Link>)}</div></>}
