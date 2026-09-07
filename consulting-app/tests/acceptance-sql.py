import sqlite3, pathlib, json
c=sqlite3.connect(':memory:')
c.executescript(pathlib.Path('drizzle/0000_hesitant_captain_stacy.sql').read_text())
def row(data,version):
 c.execute('DELETE FROM records')
 c.execute('INSERT INTO records(id,owner,kind,data,version,created_at,updated_at) VALUES(?,?,?,?,?,?,?)',('p','w','project',json.dumps(data),version,'now','now'))
sql="INSERT OR IGNORE INTO records(id,owner,kind,parent,data,created_at,updated_at) SELECT ?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM records WHERE owner=? AND id=? AND version=? AND json_extract(data,'$.quote.status')='Accepté')"
args=('t','w','task','p','{}','now','now','w','p',2)
row({'quote':{'status':'Brouillon'}},2);c.execute(sql,args);assert c.execute("SELECT count(*) FROM records WHERE kind='task'").fetchone()[0]==0
row({'quote':{'status':'Accepté'}},2);c.execute(sql,args);c.execute(sql,args);assert c.execute("SELECT count(*) FROM records WHERE kind='task'").fetchone()[0]==1
row({'quote':{'status':'Accepté'}},3);c.execute(sql,args);assert c.execute("SELECT count(*) FROM records WHERE kind='task'").fetchone()[0]==0
print('SQL acceptance, stale version and duplicate task assertions passed')
