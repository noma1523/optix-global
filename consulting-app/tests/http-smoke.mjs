// Run after npm run build. Starts an isolated local production server, no real accounts.
import {spawn,spawnSync} from 'node:child_process';import {randomBytes} from 'node:crypto';import {mkdtempSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';import assert from 'node:assert/strict';
const dir=mkdtempSync(join(tmpdir(),'optix-http-')),port=3124,base=`http://127.0.0.1:${port}`,origin='https://optix-test.example';
const password=randomBytes(24).toString('hex');const env={...process.env,NODE_ENV:'production',OPTIX_DATA_DIR:dir,OPTIX_OWNER_EMAIL:'owner@example.test',OPTIX_INITIAL_PASSWORD:password,BETTER_AUTH_URL:origin,BETTER_AUTH_SECRET:randomBytes(32).toString('base64'),OPTIX_ENCRYPTION_KEY:randomBytes(32).toString('hex')};
let server,logs='';
try{
 const init=spawnSync(process.execPath,['scripts/initialize.mjs'],{env,encoding:'utf8'});assert.equal(init.status,0,init.stderr);
 // Repeat without initial password to prove startup does not recreate accounts.
 const repeat=spawnSync(process.execPath,['scripts/initialize.mjs'],{env:{...env,OPTIX_INITIAL_PASSWORD:''},encoding:'utf8'});assert.equal(repeat.status,0,repeat.stderr);
 server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p',String(port)],{env,stdio:['ignore','pipe','pipe']});
 server.stdout.on('data',b=>logs+=b);server.stderr.on('data',b=>logs+=b);
 let ready=false;for(let i=0;i<100;i++){try{if((await fetch(base+'/api/health')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,200))}assert.ok(ready,logs);
 assert.equal((await fetch(base+'/api/optix',{headers:{'oai-authenticated-user-email':env.OPTIX_OWNER_EMAIL,'oai-authenticated-user-id':'fake'}})).status,401);
 const landing=await fetch(base+'/',{redirect:'manual'});assert.equal(landing.status,307);assert.equal(landing.headers.get('location'),'/login');
 const login=await fetch(base+'/login');assert.ok((await login.text()).includes('Votre espace Optix'));
 const signed=await fetch(base+'/api/auth/sign-in/email',{method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({email:env.OPTIX_OWNER_EMAIL,password})});assert.equal(signed.status,200);
 const cookie=signed.headers.getSetCookie().map(c=>c.split(';')[0]).join('; ');assert.ok(cookie);
 const api=async body=>{const r=await fetch(base+'/api/optix',{method:'POST',headers:{cookie,origin,'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await r.json();assert.equal(r.status,200,JSON.stringify(data));return data.result};
 const c=await api({action:'client',data:{name:'Test indépendant',sector:'Distribution',employees:40,sites:1}});
 const p=await api({action:'project',data:{name:'Stock et ERP',clientId:c.id,brief:'Nous avons des erreurs de stock et souhaitons installer un ERP.'}});
 const analyzed=await api({action:'analyze',id:p.id});assert.equal(analyzed.analysis.problems.length,2);
 await api({action:'quote',id:p.id,version:analyzed.version,data:{...analyzed.quote,taxConfirmed:true}});
 await api({action:'accept',id:p.id,confirmation:'TEST FICTIF'});
 const workspace=await(await fetch(base+'/api/optix',{headers:{cookie}})).json();assert.equal(workspace.tasks.length,9);
 const pdf=await fetch(base+'/api/optix',{method:'POST',headers:{cookie,origin,'Content-Type':'application/json'},body:JSON.stringify({action:'pdf',id:p.id})});assert.equal(pdf.status,200);assert.ok((await pdf.text()).startsWith('%PDF'));
 const form=new FormData();form.set('file',new Blob(['Procédure de test pour les stocks.'],{type:'text/plain'}),'procedure.txt');form.set('clientId',c.id);
 const uploaded=await fetch(base+'/api/optix',{method:'POST',headers:{cookie,origin},body:form});assert.equal(uploaded.status,200);const document=(await uploaded.json()).document;
 const download=await fetch(base+'/api/optix?download='+document.id,{headers:{cookie}});assert.equal(await download.text(),'Procédure de test pour les stocks.');
 const logout=await fetch(base+'/api/auth/sign-out',{method:'POST',headers:{cookie,origin,'Content-Type':'application/json'},body:'{}'});assert.equal(logout.status,200);
 assert.equal((await fetch(base+'/api/optix',{headers:{cookie}})).status,401);
 console.log('PASS: init idempotent, login, protected API, client, project, analysis, quote, 9 tasks, PDF, upload/download, logout.');
}finally{if(server&&server.exitCode===null&&server.signalCode===null){const stopped=new Promise(r=>server.once('exit',r));server.kill('SIGTERM');await stopped;}rmSync(dir,{recursive:true,force:true})}
