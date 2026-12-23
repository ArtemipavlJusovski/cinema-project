import {NextResponse} from 'next/server';
import {ADMIN_COOKIE} from '@/lib/admin-auth';
export async function POST(req:Request){const response=NextResponse.redirect(new URL('/admin/login',req.url),303);response.cookies.delete(ADMIN_COOKIE);return response}
