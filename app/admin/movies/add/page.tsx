import {requireAdmin} from '@/lib/admin-page';
import AddMovie from '../AddMovie';
export const dynamic='force-dynamic';
export default async function Page(){await requireAdmin();return <><h1 className="kino-heading">Новый фильм</h1><AddMovie/></>}
