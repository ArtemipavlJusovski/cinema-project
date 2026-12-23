import {test} from 'node:test';
import assert from 'node:assert/strict';
import {confirmationPath} from '../lib/order-payment.ts';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {listMovies,listSessions,createBooking,getBooking,getSession,addSession,addMovie,BookingError} from '../lib/kino-db.mjs';
const query=new URLSearchParams({sessionId:'1-2027-01-02-19:30',seats:'A-1,A-2'});
test('invalid methods and missing booking data are rejected',()=>{for(const m of ['', 'cash'])assert.equal(confirmationPath(query,m),null);assert.equal(confirmationPath(new URLSearchParams(),'card'),null)});
for(const method of ['card','paypal','apple'])test('payment '+method+' preserves data',()=>{const p=new URL(confirmationPath(query,method),'http://localhost');assert.equal(p.pathname,'/order/confirm');assert.equal(p.searchParams.get('sessionId'),query.get('sessionId'));assert.equal(p.searchParams.get('seats'),'A-1,A-2');assert.equal(p.searchParams.get('method'),method)});
test('SQLite seed, pricing, atomicity and persistence',()=>{
const dir=mkdtempSync(join(tmpdir(),'kino-unit-'));process.env.KINO_DB_PATH=join(dir,'test.sqlite');try{
 const movies=listMovies();assert.equal(movies.length,3);const sessions=listSessions(movies[0].id);assert.ok(sessions.length);
 const s=sessions[0];const booking=createBooking({sessionId:s.id,seats:['A-1','A-2'],method:'card',total_cents:1});
 assert.equal(booking.total_cents,s.price_cents*2);assert.deepEqual(getBooking(booking.id).seats,['A-1','A-2']);
 assert.deepEqual(getSession(s.id).occupied,['A-1','A-2']);
 assert.throws(()=>createBooking({sessionId:s.id,seats:['A-1','A-3'],method:'card'}),e=>e instanceof BookingError&&e.status===409);
 assert.deepEqual(getSession(s.id).occupied,['A-1','A-2']);
 for(const seats of [[],['I-1'],['A-13'],['A-3','A-3']])assert.throws(()=>createBooking({sessionId:s.id,seats,method:'card'}),e=>e.status===400);
 assert.throws(()=>createBooking({sessionId:'missing',seats:['A-3'],method:'card'}),e=>e.status===404);
 const newMovie=addMovie({title:'Test Film',description:'Test',genre:'Test'});const date=new Date(Date.now()+7*86400000).toISOString().slice(0,10);
 assert.ok(addSession({movieId:newMovie,date,time:'11:00',priceCents:850}));assert.throws(()=>addSession({movieId:newMovie,date,time:'11:00',priceCents:850}),e=>e.status===409);
 }finally{delete process.env.KINO_DB_PATH;rmSync(dir,{recursive:true,force:true})}
});
