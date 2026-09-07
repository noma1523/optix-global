import Database from 'better-sqlite3';
import {mkdirSync,existsSync,readFileSync,readdirSync,writeFileSync,renameSync,unlinkSync,statSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {randomUUID} from 'node:crypto';

// Single Node process, one persistent volume. No client-provided database paths.
export function openRuntime(directory) {
  const root=resolve(directory);
  mkdirSync(root,{recursive:true,mode:0o700});
  const sqlite=new Database(join(root,'optix.sqlite'));
  sqlite.pragma('journal_mode = WAL');
  sqlite.pragma('foreign_keys = ON');
  sqlite.pragma('busy_timeout = 5000');
  class Prepared {
    constructor(sql,args=[]){this.sql=sql;this.args=args;}
    bind(...args){return new Prepared(this.sql,args);}
    async first(){return sqlite.prepare(this.sql).get(...this.args)||null;}
    async all(){return {results:sqlite.prepare(this.sql).all(...this.args)};}
    execute(){const result=sqlite.prepare(this.sql).run(...this.args);return {meta:{changes:result.changes}};}
    async run(){return this.execute();}
  }
  const DB={prepare:sql=>new Prepared(sql),batch:async statements=>sqlite.transaction(()=>statements.map(s=>s.execute()))()};
  const files=join(root,'documents');mkdirSync(files,{recursive:true,mode:0o700});
  function filePath(key){
    if(typeof key!=='string'||!key||key.includes('\\')||key.split('/').some(s=>!s||s==='.'||s==='..')||key.startsWith('/'))throw Error('Clé documentaire invalide');
    const path=resolve(files,key);if(!path.startsWith(files+'/'))throw Error('Clé documentaire invalide');return path;
  }
  const BUCKET={
    async put(key,bytes){const path=filePath(key);mkdirSync(dirname(path),{recursive:true,mode:0o700});const temp=path+'.'+randomUUID()+'.tmp';try{writeFileSync(temp,new Uint8Array(bytes),{mode:0o600});renameSync(temp,path)}finally{if(existsSync(temp))unlinkSync(temp)}},
    async get(key){const path=filePath(key);if(!existsSync(path))return null;if(statSync(path).size>10_000_000)throw Error('Document trop volumineux');return {body:new Uint8Array(readFileSync(path))}},
  };
  return {DB,BUCKET,sqlite,root};
}
let instance;
export function nodeRuntime(){
  if(!instance){const directory=process.env.OPTIX_DATA_DIR;
    if(process.env.NODE_ENV==='production'&&!directory)throw Error('OPTIX_DATA_DIR doit désigner un volume persistant.');
    instance=openRuntime(directory||'.local-data');
  }
  return {...process.env,...instance};
}
export function migrateBusiness(sqlite,directory=resolve('drizzle')){
  sqlite.exec('CREATE TABLE IF NOT EXISTS optix_migrations(name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)');
  for(const name of readdirSync(directory).filter(n=>n.endsWith('.sql')).sort()){
    if(sqlite.prepare('SELECT 1 FROM optix_migrations WHERE name=?').get(name))continue;
    const sql=readFileSync(join(directory,name),'utf8');
    sqlite.transaction(()=>{sqlite.exec(sql);sqlite.prepare('INSERT INTO optix_migrations VALUES(?,?)').run(name,new Date().toISOString())})();
  }
}
