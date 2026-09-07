import test from 'node:test';import assert from 'node:assert/strict';import Database from 'better-sqlite3';
import {betterAuth} from 'better-auth';import {getMigrations} from 'better-auth/db/migration';import {hashPassword} from 'better-auth/crypto';import {randomBytes} from 'node:crypto';import {authOptions} from '../lib/auth.mjs';
test('connexion, refus des fausses identités, inscription fermée et révocation',async()=>{
 const db=new Database(':memory:');const origin='http://localhost:3000';
 const options=authOptions(db,{BETTER_AUTH_SECRET:randomBytes(32).toString('base64'),BETTER_AUTH_URL:origin,NODE_ENV:'test'});
 await(await getMigrations(options)).runMigrations();const auth=betterAuth(options);
 const password=randomBytes(20).toString('hex'),hash=await hashPassword(password),now=Date.now();
 db.prepare('INSERT INTO user(id,name,email,emailVerified,createdAt,updatedAt) VALUES(?,?,?,?,?,?)').run('owner','Test','owner@example.test',0,now,now);
 db.prepare('INSERT INTO account(id,accountId,providerId,userId,password,createdAt,updatedAt) VALUES(?,?,?,?,?,?,?)').run('account','owner','credential','owner',hash,now,now);
 const request=(path,body,headers={})=>auth.handler(new Request(origin+'/api/auth/'+path,{method:body?'POST':'GET',headers:{origin,'Content-Type':'application/json',...headers},...(body?{body:JSON.stringify(body)}:{})}));
 try{
 assert.equal(await auth.api.getSession({headers:new Headers({'oai-authenticated-user-email':'owner@example.test','oai-authenticated-user-id':'owner'})}),null);
 assert.ok((await request('sign-up/email',{email:'attacker@example.test',name:'Attacker',password})).status>=400);
 assert.ok((await request('sign-in/email',{email:'owner@example.test',password:'incorrect-password'})).status>=400);
 assert.ok((await request('sign-in/email',{email:'owner@example.test',password},{origin:'https://evil.example'})).status>=400);
 const signed=await request('sign-in/email',{email:'owner@example.test',password});assert.equal(signed.status,200);
 const cookies=signed.headers.getSetCookie();assert.ok(cookies.some(c=>/httponly/i.test(c)));const cookie=cookies.map(c=>c.split(';')[0]).join('; ');
 assert.equal((await auth.api.getSession({headers:new Headers({cookie})})).user.id,'owner');
 assert.equal((await request('sign-out',{}, {cookie})).status,200);
 assert.equal(await auth.api.getSession({headers:new Headers({cookie})}),null);
 }finally{db.close()}
});
test('configuration production refuse HTTP ou secret absent',()=>{assert.throws(()=>authOptions(null,{NODE_ENV:'production'}));assert.throws(()=>authOptions(null,{NODE_ENV:'production',BETTER_AUTH_URL:'http://example.test',BETTER_AUTH_SECRET:'x'.repeat(40)}))});
