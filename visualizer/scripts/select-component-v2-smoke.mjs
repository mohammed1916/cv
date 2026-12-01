import {readFile,writeFile} from 'node:fs/promises';
const audit=JSON.parse(await readFile('docs/component-v2-adoption.json','utf8'));
const selected=new Set();
const blockedSyntax=new Set(['462','800','801','802','804']);
const byNumber=new Map(audit.records.map(record=>[record.number,record]));
// Start with actual problem-authored uses, rather than helper imports which may not mount.
for(const family of Object.keys(audit.familyConsumers).filter(f=>f!=='PointerStateBand')){
 const direct=audit.records.filter(record=>!blockedSyntax.has(record.number)&&record.specializations.some(s=>s.family===family));
 for(const record of direct.slice(0,3))selected.add(record.number);
}
// Spread remaining samples across catalogue ranges and family compositions.
const candidates=audit.records.filter(record=>record.specializations.length&&!blockedSyntax.has(record.number));
for(let i=0;selected.size<120&&i<candidates.length;i++)selected.add(candidates[(i*37)%candidates.length].number);
const result=[...selected].map(number=>({number,title:byNumber.get(number).title,expected:byNumber.get(number).families}));
await writeFile('tests/visualization-v2/broad-cases.json',JSON.stringify(result,null,2)+'\n');console.log(`Selected ${result.length} real problem consumers.`);
