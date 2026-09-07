// Operator-only command. Credentials arrive through environment, never CLI arguments.
import {hashPassword} from 'better-auth/crypto';
import {randomUUID} from 'node:crypto';
import {nodeRuntime} from '../lib/optix/node-runtime.mjs';
const {sqlite}=nodeRuntime();
try{
 const email=process.env.OPTIX_ACCOUNT_EMAIL?.trim().toLowerCase(),password=process.env.OPTIX_ACCOUNT_PASSWORD;
 if(!email||!password||password.length<12||password.length>128)throw Error('Définir OPTIX_ACCOUNT_EMAIL et OPTIX_ACCOUNT_PASSWORD (12 à 128 caractères).');
 if(!sqlite.prepare('SELECT id FROM memberships WHERE email=?').get(email))throw Error('Ajouter ce membre et son rôle dans Optix avant de créer son compte.');
 const existing=sqlite.prepare('SELECT id FROM user WHERE email=?').get(email);
 if(existing&&process.env.OPTIX_RESET_PASSWORD!=='true')throw Error('Compte existant. Pour une réinitialisation autorisée, définir OPTIX_RESET_PASSWORD=true.');
 const id=existing?.id||randomUUID(),now=Date.now(),hash=await hashPassword(password);
 sqlite.transaction(()=>{
  if(!existing)sqlite.prepare('INSERT INTO user(id,name,email,emailVerified,createdAt,updatedAt) VALUES(?,?,?,?,?,?)').run(id,'Membre Optix',email,0,now,now);
  const account=sqlite.prepare("SELECT id FROM account WHERE userId=? AND providerId='credential'").get(id);
  if(account)sqlite.prepare('UPDATE account SET password=?,updatedAt=? WHERE id=?').run(hash,now,account.id);
  else sqlite.prepare('INSERT INTO account(id,accountId,providerId,userId,password,createdAt,updatedAt) VALUES(?,?,?,?,?,?,?)').run(randomUUID(),id,'credential',id,hash,now,now);
  sqlite.prepare('DELETE FROM session WHERE userId=?').run(id);
 })();
 console.log('Compte préparé ; les anciennes sessions ont été révoquées.');
}finally{sqlite.close()}
