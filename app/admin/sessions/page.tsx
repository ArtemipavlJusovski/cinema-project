import Link from "next/link";

export default function AdminSessionsPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-10">
      <h1 className="text-3xl font-semibold mb-4">Сеансы</h1>
      <p className="text-zinc-300 mb-4">Общий список сеансов ещё не реализован. Сеансы можно добавлять из карточки фильма при настроенном Supabase.</p>
      <Link href="/admin/movies" className="text-blue-400 underline">Перейти к фильмам</Link>
    </main>
  );
}
