import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';

const defaultFile = resolve(process.cwd(), '.kino-data', 'kino.sqlite');
const movies = [
 {id:'1',title:'Интерстеллар',description:'Научно-фантастическое путешествие через пространство и время.',poster:'/posters/interstellar.jpg',genre:'Фантастика'},
 {id:'2',title:'Начало',description:'Путешествие в мир сновидений и идей.',poster:'/posters/inception.jpg',genre:'Триллер'},
 {id:'3',title:'Джокер',description:'Драматическая история героя в большом городе.',poster:'/posters/joker.jpg',genre:'Драма'}
];
function isoDate(n=0) { const d=new Date(); d.setUTCDate(d.getUTCDate()+n); return d.toISOString().slice(0,10); }
export function db() {
 const path=process.env.KINO_DB_PATH || defaultFile;
 if(path !== ':memory:') mkdirSync(dirname(path),{recursive:true});
 const connection=new DatabaseSync(path);
 connection.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000;');
 connection.exec(`
 CREATE TABLE IF NOT EXISTS movies(id TEXT PRIMARY KEY,title TEXT NOT NULL,description TEXT NOT NULL,poster TEXT NOT NULL,genre TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,movie_id TEXT NOT NULL REFERENCES movies(id),date TEXT NOT NULL,time TEXT NOT NULL,price_cents INTEGER NOT NULL CHECK(price_cents>0),UNIQUE(date,time));
 CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY,session_id TEXT NOT NULL REFERENCES sessions(id),method TEXT NOT NULL,total_cents INTEGER NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS seats(session_id TEXT NOT NULL REFERENCES sessions(id),seat TEXT NOT NULL,booking_id TEXT NOT NULL REFERENCES bookings(id),PRIMARY KEY(session_id,seat));
 CREATE TABLE IF NOT EXISTS metadata(key TEXT PRIMARY KEY);
 `);
 connection.exec('BEGIN IMMEDIATE');
 try {
  if(!connection.prepare("SELECT key FROM metadata WHERE key='seed-v1'").get()) {
   const movie=connection.prepare('INSERT OR IGNORE INTO movies VALUES(?,?,?,?,?)');
   const session=connection.prepare('INSERT OR IGNORE INTO sessions VALUES(?,?,?,?,?)');
   for(const [i,m] of movies.entries()) {
    movie.run(m.id,m.title,m.description,m.poster,m.genre);
    for(let d=0;d<3;d++) for(const t of ['12:00','16:00','20:00']){
      const time=String(Number(t.slice(0,2))+i).padStart(2,'0')+':00'; const date=isoDate(d+1);
      session.run(m.id+'-'+date+'-'+time.replace(':',''),m.id,date,time,850);
    }
   }
   connection.prepare("INSERT INTO metadata VALUES('seed-v1')").run();
  }
  connection.exec('COMMIT');
 } catch(e) {connection.exec('ROLLBACK');connection.close();throw e;}
 return connection;
}
function withDb(fn) {const c=db();try{return fn(c)}finally{c.close()}}
export function listMovies(){return withDb(c=>c.prepare('SELECT * FROM movies ORDER BY id').all())}
export function listSessions(movieId){return withDb(c=>movieId?c.prepare('SELECT s.*,m.title FROM sessions s JOIN movies m ON m.id=s.movie_id WHERE movie_id=? ORDER BY date,time').all(movieId):c.prepare('SELECT s.*,m.title FROM sessions s JOIN movies m ON m.id=s.movie_id ORDER BY date,time').all())}
export function getSession(id){return withDb(c=>{const s=c.prepare('SELECT s.*,m.title FROM sessions s JOIN movies m ON m.id=s.movie_id WHERE s.id=?').get(id);return s?{...s,occupied:c.prepare('SELECT seat FROM seats WHERE session_id=? ORDER BY seat').all(id).map(r=>r.seat)}:null})}
export function getBooking(id){return withDb(c=>{const b=c.prepare('SELECT b.*,s.date,s.time,m.title FROM bookings b JOIN sessions s ON s.id=b.session_id JOIN movies m ON m.id=s.movie_id WHERE b.id=?').get(id);return b?{...b,seats:c.prepare('SELECT seat FROM seats WHERE booking_id=? ORDER BY seat').all(id).map(r=>r.seat)}:null})}
export function listBookings(){return withDb(c=>c.prepare("SELECT b.*,s.date,s.time,m.title,(SELECT group_concat(seat, ', ') FROM seats WHERE booking_id=b.id) AS seats FROM bookings b JOIN sessions s ON b.session_id=s.id JOIN movies m ON m.id=s.movie_id ORDER BY created_at DESC").all())}
export class BookingError extends Error {constructor(status,message){super(message);this.status=status}}
export function createBooking(input) {
 if(!input || typeof input.sessionId!=='string' || !Array.isArray(input.seats) || input.seats.length<1 || input.seats.length>8 || new Set(input.seats).size!==input.seats.length || !input.seats.every(s=>typeof s==='string' && /^[A-H]-(?:[1-9]|1[0-2])$/.test(s)) || !['card','paypal','apple'].includes(input.method)) throw new BookingError(400,'Некорректные данные заказа');
 const c=db();try{
 c.exec('BEGIN IMMEDIATE');
 try{
  const session=c.prepare('SELECT * FROM sessions WHERE id=?').get(input.sessionId);
  if(!session)throw new BookingError(404,'Сеанс не найден');
  if(session.date<isoDate())throw new BookingError(400,'Сеанс уже прошёл');
  const existing=c.prepare('SELECT 1 FROM seats WHERE session_id=? AND seat=?');
  if(input.seats.some(s=>existing.get(input.sessionId,s)))throw new BookingError(409,'Одно из мест уже забронировано');
  const id=randomUUID();const total=session.price_cents*input.seats.length;
  c.prepare('INSERT INTO bookings VALUES(?,?,?,?,?)').run(id,input.sessionId,input.method,total,new Date().toISOString());
  const insert=c.prepare('INSERT INTO seats VALUES(?,?,?)');for(const seat of input.seats)insert.run(input.sessionId,seat,id);
  c.exec('COMMIT');return {id,total_cents:total};
 }catch(e){c.exec('ROLLBACK');throw e}
 }finally{c.close()}
}
export function addMovie(input){
 if(!input || typeof input.title!=='string' || !input.title.trim() || input.title.length>100 || typeof input.description!=='string'||input.description.length>1000|| typeof input.genre!=='string'||input.genre.length>60)throw new BookingError(400,'Некорректные данные фильма');
 const id=randomUUID();withDb(c=>c.prepare('INSERT INTO movies VALUES(?,?,?,?,?)').run(id,input.title.trim(),input.description.trim(),'',input.genre.trim()));return id;
}
export function addSession(input){
 const {movieId,date,time,priceCents}=input||{};
 if(typeof movieId!=='string'||typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date||date<isoDate()||typeof time!=='string'||!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)||!Number.isInteger(priceCents)||priceCents<100||priceCents>50000)throw new BookingError(400,'Некорректные данные сеанса');
 return withDb(c=>{if(!c.prepare('SELECT id FROM movies WHERE id=?').get(movieId))throw new BookingError(404,'Фильм не найден');if(c.prepare('SELECT id FROM sessions WHERE date=? AND time=?').get(date,time))throw new BookingError(409,'На это время уже есть сеанс');const id=movieId+'-'+date+'-'+time.replace(':','');c.prepare('INSERT INTO sessions VALUES(?,?,?,?,?)').run(id,movieId,date,time,priceCents);return id;});
}
