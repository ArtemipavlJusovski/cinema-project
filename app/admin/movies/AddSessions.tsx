'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
export default function AddSession({movieId}:{movieId:string}){
 const router=useRouter();const [message,setMessage]=useState('');const [busy,setBusy]=useState(false);
 return <form className="kino-card space-y-3 max-w-xl" onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget);setBusy(true);setMessage('');try{const r=await fetch('/api/admin/catalog',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({kind:'session',movieId,date:f.get('date'),time:f.get('time'),priceCents:Math.round(Number(f.get('price'))*100)})});const data=await r.json();if(!r.ok)throw new Error(data.error);setMessage('Сеанс добавлен');router.refresh()}catch(e){setMessage(e instanceof Error?e.message:'Ошибка')}finally{setBusy(false)}}}><h2 className="text-xl font-bold">Добавить сеанс</h2><label className="block">Дата<input className="kino-input" type="date" name="date" required/></label><label className="block">Время<input className="kino-input" type="time" name="time" required/></label><label className="block">Цена (€)<input className="kino-input" type="number" name="price" min="1" max="500" step=".01" defaultValue="8.50" required/></label><button className="kino-button" disabled={busy}>Добавить сеанс</button><p role="status">{message}</p></form>
}
