import {runtime} from './store';
const encode=(b:Uint8Array)=>btoa(String.fromCharCode(...b));const decode=(s:string)=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function key(){const secret=String(runtime().OPTIX_ENCRYPTION_KEY||'');if(!secret)throw Error('Le chiffrement serveur doit être configuré avant de connecter une clé.');return crypto.subtle.importKey('raw',(/^[a-f0-9]{64}$/i.test(secret)?Uint8Array.from(secret.match(/../g)!,x=>parseInt(x,16)):decode(secret)),'AES-GCM',false,['encrypt','decrypt'])}
export async function encrypt(value:string){const iv=crypto.getRandomValues(new Uint8Array(12));const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key(),new TextEncoder().encode(value));return encode(iv)+'.'+encode(new Uint8Array(ciphertext))}
export async function decrypt(value:string){const [iv,ciphertext]=value.split('.');return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(iv)},await key(),decode(ciphertext)))}
