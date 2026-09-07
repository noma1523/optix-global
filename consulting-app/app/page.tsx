import Workspace from './workspace';
import {headers} from 'next/headers';
import {redirect} from 'next/navigation';
import {getAuth} from '@/lib/auth.mjs';
export const dynamic='force-dynamic';
export default async function Page(){const session=await getAuth().api.getSession({headers:await headers()});if(!session)redirect('/login');return <Workspace/>}
