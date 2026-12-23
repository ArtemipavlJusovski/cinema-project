import {requireAdmin} from '@/lib/admin-page';
import {listSessions} from '@/lib/kino-db.mjs';
export const dynamic='force-dynamic';
export default async function Page(){await requireAdmin();return <><h1 className="kino-heading">Сеансы</h1><div className="kino-card overflow-x-auto"><table className="w-full text-left"><thead><tr><th>Фильм</th><th>Дата</th><th>Время</th><th>Цена</th></tr></thead><tbody>{listSessions().map(s=><tr key={s.id} className="border-t border-zinc-700"><td className="py-3">{s.title}</td><td>{s.date}</td><td>{s.time}</td><td>{(s.price_cents/100).toFixed(2)} €</td></tr>)}</tbody></table></div></>}
