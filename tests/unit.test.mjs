import {test} from 'node:test';
import assert from 'node:assert/strict';
import {confirmationPath} from '../lib/order-payment.ts';
import {movies} from '../app/data/movies.ts';
const order = new URLSearchParams({movie:'Film & Co',date:'2027-01-02',time:'19:30',seats:'1-2,1-3',total:'20'});
test('no or unsupported payment method is rejected',()=>{for(const method of ['', 'cash']) assert.equal(confirmationPath(order,method),null)});
for(const method of ['card','paypal','apple']) test(`payment ${method} preserves booking parameters`,()=>{
 const url=new URL(confirmationPath(order,method),'http://localhost');
 assert.equal(url.pathname,'/order/confirm');
 for(const [key,value] of order) assert.equal(url.searchParams.get(key),value);
 assert.equal(url.searchParams.get('method'),method);
});
test('missing order fields do not become literal null',()=>{
 const url=new URL(confirmationPath(new URLSearchParams(),'card'),'http://localhost');
 assert.equal(url.searchParams.get('movie'),'');
});
test('static movie ids are unique and records complete',()=>{
 assert.ok(movies.length>0); assert.equal(new Set(movies.map(x=>x.id)).size,movies.length);
 for(const movie of movies){assert.ok(movie.title);assert.match(movie.poster,/^\/posters\/.+\.jpg$/);assert.ok(Object.keys(movie.sessions).length>0)}
});
test('static slot times and dates are valid and unique',()=>{
 for(const movie of movies) for(const [date,times] of Object.entries(movie.sessions)){
 assert.match(date,/^\d{4}-\d{2}-\d{2}$/); assert.ok(!Number.isNaN(Date.parse(date))); assert.equal(new Set(times).size,times.length);
 for(const time of times) assert.match(time,/^(?:[01]\d|2[0-3]):[0-5]\d$/);
 }
});
