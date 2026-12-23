import {notFound,redirect} from 'next/navigation';
import {getSession} from '@/lib/kino-db.mjs';
export const dynamic='force-dynamic';
export default async function Page({params}:{params:Promise<{sessionId:string}>}){const {sessionId}=await params;const s=getSession(sessionId);if(!s)notFound();redirect('/movies/'+s.movie_id+'/sessions/'+encodeURIComponent(s.id))}
