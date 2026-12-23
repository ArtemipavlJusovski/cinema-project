import Link from "next/link";
type Props={id:string;title:string;description:string;posterUrl:string};
export default function MovieCard({id,title,description,posterUrl}:Props){
 return <Link href={`/movies/${id}`} className="kino-card group overflow-hidden p-0!">
 <div role="img" aria-label={title} className="h-72 bg-cover bg-center bg-zinc-800" style={{backgroundImage:posterUrl?`linear-gradient(0deg,#10111455,transparent),url("${posterUrl}")`:'linear-gradient(135deg,#3b0d1b,#202735)'}}/>
 <div className="p-5"><h2 className="text-xl font-bold">{title}</h2><p className="kino-muted mt-2">{description}</p><p className="mt-4 text-red-400 font-semibold">Выбрать сеанс →</p></div></Link>
}
