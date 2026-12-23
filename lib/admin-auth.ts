import {createHmac,randomBytes,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
export const ADMIN_COOKIE='kino_admin';
function sign(value:string){const secret=process.env.ADMIN_PASSWORD;if(!secret)return '';return createHmac('sha256',secret).update(value).digest('hex')}
export function passwordMatches(password:unknown){const secret=process.env.ADMIN_PASSWORD;if(!secret||typeof password!=='string')return false;return timingSafeEqual(Buffer.from(sign(password),'hex'),Buffer.from(sign(secret),'hex'))}
export function issueAdmin(){const value=String(Date.now()+8*3600000)+'.'+randomBytes(24).toString('hex');return value+'.'+sign(value)}
export function verifyAdmin(token?:string){if(!token||!process.env.ADMIN_PASSWORD)return false;const [expires,nonce,mac,...rest]=token.split('.');if(rest.length||!expires||!nonce||!mac||!/^\d+$/.test(expires)||!/^\w{48}$/.test(nonce)||!/^\w{64}$/.test(mac)||Number(expires)<=Date.now())return false;const expected=sign(expires+'.'+nonce);return timingSafeEqual(Buffer.from(mac),Buffer.from(expected))}
export async function isAdmin(){return verifyAdmin((await cookies()).get(ADMIN_COOKIE)?.value)}
