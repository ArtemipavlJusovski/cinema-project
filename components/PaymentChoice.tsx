'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {confirmationPath} from '@/lib/order-payment';
export default function PaymentChoice({sessionId,seats}:{sessionId:string;seats:string[]}){
 const [method,setMethod]=useState('');const [error,setError]=useState('');const router=useRouter();
 return <form onSubmit={e=>{e.preventDefault();const path=confirmationPath(new URLSearchParams({sessionId,seats:seats.join(',')}),method);if(path)router.push(path);else setError('Выберите способ оплаты!')}} className="space-y-4">{[['card','Банковская карта'],['paypal','PayPal'],['apple','Apple Pay']].map(([value,label])=><label key={value} className="flex gap-3 items-center p-3 border rounded-lg border-zinc-700"><input name="payment" type="radio" value={value} onChange={()=>{setMethod(value);setError('')}}/>{label}</label>)}<p role="alert" className="text-red-400">{error}</p><button className="kino-button w-full">Далее →</button></form>
}
