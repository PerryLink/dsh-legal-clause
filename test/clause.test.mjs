import test from'node:test';import assert from'node:assert/strict';import{mkdtemp,rm,readFile}from'node:fs/promises';import os from'node:os';import path from'node:path';import{createTools}from'../lib/plugin/tools.js'
import{parseClauses}from'../lib/core/clause.js'
import{createHash}from'node:crypto'
class T{map=new Map();get(k){return this.map.get(k)};entries(){return this.map.entries()};get size(){return this.map.size};async put(k,v){this.map.set(k,v)}}
const contract=['1. Confidentiality','Confidential information.','2. Payment','Payment within 30 days.','3. Termination','Either party may terminate.'].join('\n')
test('clause tree + export',async()=>{const d=await mkdtemp(path.join(os.tmpdir(),'clause-'));try{const ts=createTools({contracts:new T(),baseDir:d});const b=Object.fromEntries(ts.map(t=>[t.name,t]));const r=await b['legal_clause_tree'].execute({contract_text:contract},{callId:'c'});assert.equal(r.clauses,3);assert.equal(r.unresolved,0);const x=await b['legal_export_tree'].execute({contract_id:r.contract_id},{callId:'c'});assert.match(await readFile(x.path,'utf8'),/confidentiality/)}finally{await rm(d,{recursive:true,force:true})}})
test('empty rejected',async()=>{const ts=createTools({contracts:new T(),baseDir:'/tmp/c'});const b=Object.fromEntries(ts.map(t=>[t.name,t]));await assert.rejects(()=>b['legal_clause_tree'].execute({contract_text:''},{callId:'c'}))})

test('export no longer exposes an unused version parameter',()=>{const tools=createTools({contracts:new T(),baseDir:'/tmp/c'});const exp=tools.find((t)=>t.name==='legal_export_tree');assert.ok(exp);assert.ok(!Object.hasOwn(exp.parameters??{},'version'))})

test('text_hash is a 16-hex SHA-256 prefix of the clause body',()=>{const clause=parseClauses('1. Confidentiality\nKeep it confidential.')[0];const expected=createHash('sha256').update('Confidentiality\nKeep it confidential.').digest('hex').slice(0,16);assert.equal(clause.text_hash,expected);assert.match(clause.text_hash,/^[0-9a-f]{16}$/)})
