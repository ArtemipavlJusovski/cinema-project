export interface Movie {id:string;title:string;description:string;poster:string;genre:string}
export interface Session {id:string;movie_id:string;date:string;time:string;price_cents:number;title:string;occupied?:string[]}
export interface Booking {id:string;session_id:string;method:string;total_cents:number;created_at:string;date:string;time:string;title:string;seats:string[]}
export function listMovies():Movie[];
export function listSessions(movieId?:string):Session[];
export function getSession(id:string):(Session & {occupied:string[]})|null;
export function getBooking(id:string):Booking|null;
export function listBookings():(Omit<Booking,'seats'> & {seats:string})[];
export class BookingError extends Error {status:number}
export function createBooking(input:unknown):{id:string;total_cents:number};
export function addMovie(input:unknown):string;
export function addSession(input:unknown):string;
