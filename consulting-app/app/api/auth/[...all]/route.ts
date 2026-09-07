import {getAuth} from '@/lib/auth.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const handler=(request:Request)=>getAuth().handler(request);
export const GET=handler;
export const POST=handler;
