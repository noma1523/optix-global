'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {Lock,LoaderCircle} from 'lucide-react';
import {authClient} from '@/lib/auth-client';
import {Button} from '@/components/ui/button';
import {Input} from '@/components/ui/input';
import {Label} from '@/components/ui/label';
export default function Login(){const router=useRouter();const[email,setEmail]=useState(''),[password,setPassword]=useState(''),[pending,setPending]=useState(false),[error,setError]=useState('');
async function submit(e:React.FormEvent){e.preventDefault();setPending(true);setError('');try{const result=await authClient.signIn.email({email,password,rememberMe:false});if(result.error){setError('Connexion refusée. Vérifiez vos identifiants ou réessayez dans une minute.');return}router.replace('/');router.refresh()}catch{setError('Connexion indisponible. Réessayez dans un instant.')}finally{setPending(false)}}
return <main className="login-shell"><section className="login-card"><div className="login-brand">OPTIX <span>GLOBAL</span></div><div className="login-icon"><Lock size={24}/></div><h1>Votre espace Optix</h1><p>Connectez-vous pour accéder à vos clients, vos projets et vos propositions.</p><form onSubmit={submit}><div><Label htmlFor="email">Adresse email</Label><Input id="email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/></div><div><Label htmlFor="password">Mot de passe</Label><Input id="password" type="password" autoComplete="current-password" required maxLength={128} value={password} onChange={e=>setPassword(e.target.value)}/></div>{error&&<p role="alert" className="error">{error}</p>}<Button type="submit" disabled={pending}>{pending?<LoaderCircle size={16} className="spin"/>:'Se connecter'}</Button></form><small>Accès réservé aux comptes autorisés par Optix Global. Pour obtenir un accès ou réinitialiser votre mot de passe, contactez votre administrateur.</small></section></main>}
