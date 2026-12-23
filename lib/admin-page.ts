import {redirect} from 'next/navigation';
import {isAdmin} from './admin-auth';
export async function requireAdmin(){if(!await isAdmin())redirect('/admin/login')}
