import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parse} from '@babel/parser';
import {FAMILY_CONTRACTS} from './familyContracts.js';
const manifest=JSON.parse(await readFile(new URL('./adoption-manifest.json',import.meta.url),'utf8'));
const original=JSON.parse(await readFile(new URL('./adoption-api.json',import.meta.url),'utf8'));
for(const item of manifest)test(`${item.family}: old imports, public props and versioned implementation are preserved`,async()=>{
 const bridge=await readFile(new URL(`../shared/${item.family}.jsx`,import.meta.url),'utf8');
 assert.ok(bridge.includes(`../component_v2/adopted/${item.family}.jsx`));
 const source=await readFile(new URL(`./adopted/${item.family}.jsx`,import.meta.url),'utf8');
 const ast=parse(source,{sourceType:'module',plugins:['jsx']});
 for(const contract of original[item.family]){
  const fn=ast.program.body.find(s=>s.declaration?.type==='FunctionDeclaration'&&s.declaration.id?.name===contract.name)?.declaration;
  assert.ok(fn,contract.name);
  if(contract.props){const props=new Set(fn.params[0].properties.map(p=>p.key?.name??`...${p.argument?.name}`));for(const name of contract.props)assert.ok(props.has(name),`${item.family}.${name}`);}
 }
 assert.ok(source.includes(`useAdoptedView("${item.family}"`)||source.includes(`useAdoptedView('${item.family}'`));
 assert.ok(FAMILY_CONTRACTS[item.family]);
});
test('every advertised shared family is backed by a substantial implementation',async()=>{
 assert.ok(manifest.length>=30);assert.equal(new Set(manifest.map(f=>f.family)).size,manifest.length);
 for(const item of manifest){const source=await readFile(new URL(`./adopted/${item.family}.jsx`,import.meta.url),'utf8');assert.ok(source.length>600,item.family);}
});
