import test from 'node:test';import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';import {tmpdir} from 'node:os';import {join} from 'node:path';
import {openRuntime,migrateBusiness} from '../lib/optix/node-runtime.mjs';
test('transactions, persistance et chemins documentaires',async()=>{
 const directory=mkdtempSync(join(tmpdir(),'optix-'));let r=openRuntime(directory);
 try{migrateBusiness(r.sqlite);migrateBusiness(r.sqlite);
 await r.DB.prepare('INSERT INTO memberships VALUES(?,?,?,?)').bind('u','a@example.test','w','Super Admin').run();
 await assert.rejects(r.DB.batch([r.DB.prepare('INSERT INTO memberships VALUES(?,?,?,?)').bind('v','b@example.test','w','Consultant'),r.DB.prepare('INSERT INTO memberships VALUES(?,?,?,?)').bind('u','a@example.test','w','Super Admin')]));
 assert.equal(await r.DB.prepare('SELECT * FROM memberships WHERE id=?').bind('v').first(),null);
 await r.BUCKET.put('w/document',new TextEncoder().encode('Document privé'));
 for(const key of ['../secret','/etc/passwd','w/../../secret','w\\secret'])await assert.rejects(r.BUCKET.get(key));
 r.sqlite.close();r=openRuntime(directory);
 assert.equal((await r.DB.prepare('SELECT * FROM memberships WHERE id=?').bind('u').first()).role,'Super Admin');
 assert.equal(new TextDecoder().decode((await r.BUCKET.get('w/document')).body),'Document privé');
 }finally{r.sqlite.close();rmSync(directory,{recursive:true,force:true})}
});
