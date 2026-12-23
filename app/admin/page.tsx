import {requireAdmin} from '@/lib/admin-page';
import {listMovies,listSessions,listBookings} from '@/lib/kino-db.mjs';
export const dynamic='force-dynamic';
export default async function Page(){await requireAdmin();return <><h1 className="kino-heading">Администрирование KINO</h1><div className="grid gap-4 sm:grid-cols-3">{[['Фильмы',listMovies().length],['Сеансы',listSessions().length],['Брони',listBookings().length]].map(([label,count])=><div key={label} className="kino-card"><p className="kino-muted">{label}</p><p className="text-4xl font-bold mt-2">{count}</p></div>)}</div></>}
