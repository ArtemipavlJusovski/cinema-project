import {NextResponse} from 'next/server';
import {isAdmin} from '@/lib/admin-auth';
import {addMovie,addSession,BookingError} from '@/lib/kino-db.mjs';
export async function POST(req:Request){
 if(!await isAdmin())return NextResponse.json({error:'Доступ запрещён'},{status:401});
 let body;try{body=await req.json()}catch{return NextResponse.json({error:'Некорректный JSON'},{status:400})}
 try{const id=body?.kind==='movie'?addMovie(body):body?.kind==='session'?addSession(body):null;return id?NextResponse.json({id},{status:201}):NextResponse.json({error:'Неизвестная операция'},{status:400})}catch(e){if(e instanceof BookingError)return NextResponse.json({error:e.message},{status:e.status});return NextResponse.json({error:'Не удалось сохранить'},{status:500})}
}
