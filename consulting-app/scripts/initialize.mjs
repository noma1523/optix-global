import {getMigrations} from 'better-auth/db/migration';
import {hashPassword} from 'better-auth/crypto';
import {randomUUID} from 'node:crypto';
import {nodeRuntime,migrateBusiness} from '../lib/optix/node-runtime.mjs';
import {authOptions} from '../lib/auth.mjs';
const {sqlite}=nodeRuntime();
migrateBusiness(sqlite);
const plan=await getMigrations(authOptions(sqlite));
await plan.runMigrations();
const email=process.env.OPTIX_OWNER_EMAIL?.trim().toLowerCase();
if(!email||!/^\S+@\S+\.\S+$/.test(email))throw Error('Configurer OPTIX_OWNER_EMAIL.');
const existing=sqlite.prepare('SELECT id FROM user WHERE email=?').get(email);
if(!existing){
  const password=process.env.OPTIX_INITIAL_PASSWORD;
  if(!password||password.length<12||password.length>128)throw Error('Configurer un mot de passe initial de 12 à 128 caractères dans OPTIX_INITIAL_PASSWORD.');
  const hash=await hashPassword(password),id=randomUUID(),now=Date.now();
  sqlite.transaction(()=>{
    sqlite.prepare('INSERT INTO user(id,name,email,emailVerified,createdAt,updatedAt) VALUES(?,?,?,?,?,?)').run(id,'Direction Optix',email,0,now,now);
    sqlite.prepare('INSERT INTO account(id,accountId,providerId,userId,password,createdAt,updatedAt) VALUES(?,?,?,?,?,?,?)').run(randomUUID(),id,'credential',id,hash,now,now);
    sqlite.prepare('INSERT INTO memberships(id,email,workspace,role) VALUES(?,?,?,?)').run(id,email,id,'Super Admin');
  })();
  console.log('Compte propriétaire créé. Retirez OPTIX_INITIAL_PASSWORD des variables après la première connexion.');
}
console.log('Base et authentification prêtes.');
sqlite.close();
