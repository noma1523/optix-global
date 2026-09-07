import {env} from 'cloudflare:workers';
export const runtime=()=>env as any;
export const db=()=>{if(!runtime().DB)throw Error('Base de données indisponible');return runtime().DB};
export async function list(owner:string,kind:string){const r=await db().prepare('SELECT * FROM records WHERE owner=? AND kind=? ORDER BY created_at DESC').bind(owner,kind).all();return r.results.map(unpack)}
export function unpack(r:any){return {...JSON.parse(r.data),id:r.id,version:r.version,createdAt:r.created_at,updatedAt:r.updated_at}}
export async function get(owner:string,id:string,kind?:string){const r=await db().prepare('SELECT * FROM records WHERE owner=? AND id=?').bind(owner,id).first();if(!r||kind&&r.kind!==kind)throw Error('Dossier introuvable');return unpack(r)}
export function insert(owner:string,kind:string,data:any,parent:string|null=null,id=crypto.randomUUID()){const now=new Date().toISOString();return {id,statement:db().prepare('INSERT INTO records(id,owner,kind,parent,data,created_at,updated_at) VALUES(?,?,?,?,?,?,?)').bind(id,owner,kind,parent,JSON.stringify(data),now,now)}}
export async function create(owner:string,kind:string,data:any,parent:string|null=null){const q=insert(owner,kind,data,parent);await q.statement.run();return get(owner,q.id)}
export async function update(owner:string,id:string,data:any,version:number){const {id:_,version:__,createdAt:___,updatedAt:____,...clean}=data;const r=await db().prepare('UPDATE records SET data=?, version=version+1, updated_at=? WHERE owner=? AND id=? AND version=?').bind(JSON.stringify(clean),new Date().toISOString(),owner,id,version).run();if(!r.meta.changes)throw Error('Ce dossier a été modifié. Rechargez avant de réessayer.');return get(owner,id)}
export async function log(owner:string,actor:string,action:string,target:string){await db().prepare('INSERT INTO audit(id,owner,actor,action,target,created_at) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),owner,actor,action,target,new Date().toISOString()).run()}
