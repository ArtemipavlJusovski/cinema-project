import {requireAdmin} from '@/lib/admin-page';
import {listBookings} from '@/lib/kino-db.mjs';
export const dynamic='force-dynamic';
export default async function Page(){await requireAdmin();const bookings=listBookings();return <><h1 className="kino-heading">Заказы</h1>{bookings.length===0?<p>Нет бронирований</p>:<div className="kino-card overflow-x-auto"><table className="w-full text-left"><thead><tr><th>Фильм</th><th>Сеанс</th><th>Места</th><th>Сумма</th><th>Статус</th></tr></thead><tbody>{bookings.map(b=><tr className="border-t border-zinc-700" key={b.id}><td className="py-3">{b.title}</td><td>{b.date} {b.time}</td><td>{b.seats}</td><td>{(b.total_cents/100).toFixed(2)} €</td><td>Демо-бронь</td></tr>)}</tbody></table></div>}</>}
