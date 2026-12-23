import {test} from 'node:test';
import assert from 'node:assert/strict';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3100';
async function post(path,body){return fetch(base+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)})}
test('email endpoint rejects a missing email with 400',async()=>{const r=await post('/api/send-email',{movie:'Demo'});assert.equal(r.status,400);assert.deepEqual(await r.json(),{error:'Email is required'})});
test('email endpoint rejects empty email with 400',async()=>{const r=await post('/api/send-email',{email:''});assert.equal(r.status,400);assert.deepEqual(await r.json(),{error:'Email is required'})});
test('malformed email JSON fails without sending any email',async()=>{const r=await fetch(base+'/api/send-email',{method:'POST',headers:{'content-type':'application/json'},body:'{'});assert.equal(r.status,500);assert.deepEqual(await r.json(),{error:'Failed to send email'})});
test('local admin endpoint rejects incorrect test password',async()=>{const r=await post('/api/send-email/admin/login',{password:'not-the-test-password'});assert.equal(r.status,401);assert.deepEqual(await r.json(),{success:false})});
test('local admin endpoint accepts configured dummy password',async()=>{const r=await post('/api/send-email/admin/login',{password:'kino-test-only-password'});assert.equal(r.status,200);assert.deepEqual(await r.json(),{success:true})});
