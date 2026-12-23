import MovieCard from "@/components/MovieCard";
import {listMovies} from "@/lib/kino-db.mjs";
export const dynamic='force-dynamic';
export default function MoviesPage(){return <main className="kino-shell"><h1 className="kino-heading">Сейчас в кино</h1><p className="kino-muted mb-8">Выберите фильм и сеанс. Учебная демонстрация бронирования.</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{listMovies().map(m=><MovieCard key={m.id} id={m.id} title={m.title} description={m.description} posterUrl={m.poster}/>)}</div></main>}
