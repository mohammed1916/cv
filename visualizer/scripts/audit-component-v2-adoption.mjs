import {readFile,writeFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {parse} from '@babel/parser';
const root=process.cwd();
const manifest=JSON.parse(await readFile('src/components/component_v2/adoption-manifest.json','utf8'));
const catalogue=JSON.parse(await readFile('public/data/leetcodeCatalog.json','utf8'));
const families=new Set(manifest.map(item=>item.family));
const cache=new Map();
async function resolve(base,specifier){
 if(!specifier.startsWith('.'))return null;
 const full=path.resolve(path.dirname(base),specifier);
 for(const candidate of [full,...['.jsx','.js','.tsx','.ts','/index.jsx','/index.js'].map(ext=>full+ext)]){
  try{if((await stat(candidate)).isFile()&&/\.[jt]sx?$/.test(candidate))return candidate;}catch{/* Try supported module extensions. */}
 }
 return null;
}
async function moduleInfo(file){
 if(cache.has(file))return cache.get(file);
 const promise=(async()=>{
  let text;try{text=await readFile(file,'utf8');}catch{return {imports:[],specializations:[]};}
  const imports=[];const localFamilies=new Map();
  for(const match of text.matchAll(/(?:import|export)\s+([\s\S]*?)\s+from\s*['"]([^'"]+)['"]/g)){
   const target=await resolve(file,match[2]);if(target)imports.push(target);
   const family=path.basename(match[2]).replace(/\.[jt]sx?$/,'');
   if(families.has(family)&&match[0].startsWith('import')){
    const local=match[1].trim().split(/[,{\s]/)[0];if(local)localFamilies.set(local,family);
   }
  }
  const specializations=[];
  if(localFamilies.size){
   try{
    const ast=parse(text,{sourceType:'module',plugins:['jsx','typescript']});
    function visit(node){if(!node||typeof node!=='object')return;
     if(node.type==='JSXOpeningElement'&&localFamilies.has(node.name?.name))specializations.push({family:localFamilies.get(node.name.name),line:node.loc.start.line,props:node.attributes.filter(a=>a.type==='JSXAttribute').map(a=>a.name.name),bindings:Object.fromEntries(node.attributes.filter(a=>a.type==='JSXAttribute'&&a.value).map(a=>[a.name.name,text.slice(a.value.start,a.value.end).slice(0,240)]))});
     for(const [key,value] of Object.entries(node))if(!['loc','start','end','tokens','comments'].includes(key)){if(Array.isArray(value))value.forEach(visit);else if(value&&typeof value==='object')visit(value);}
    }visit(ast.program);
   }catch{/* A source inventory must not claim a malformed consumer was verified. */}
  }
  return {imports,specializations};
 })();cache.set(file,promise);return promise;
}
const records=[];
for(const problem of catalogue.problems){
 const entry=path.resolve(`src/problems/Problem${problem.number}/index.jsx`);
 const found=new Set(),seen=new Set(),specializations=[];
 async function walk(file){
  if(seen.has(file))return;seen.add(file);
  const relative=path.relative(root,file);
  // Follow UI dependencies, not global catalogue registries that would make every route look adopted.
  if(!(relative.startsWith('src/components/')||relative.startsWith(`src/problems/Problem${problem.number}/`)||relative.startsWith('src/problems/families/')))return;
  const family=path.basename(file).replace(/\.[jt]sx?$/,'');
  if(relative.startsWith('src/components/component_v2/adopted/')&&families.has(family))found.add(family);
  const info=await moduleInfo(file);
  if(relative.startsWith('src/problems/'))for(const specialization of info.specializations)specializations.push({...specialization,source:relative});
  for(const imported of info.imports)await walk(imported);
 }
 await walk(entry);
 records.push({number:problem.number,title:problem.title,families:[...found].sort(),specializations,status:'static dependency reachability; runtime validation recorded separately'});
}
const report={version:1,familyCount:families.size,reachableProblems:records.filter(r=>r.families.length).length,totalProblems:records.length,
 primaryFamilyReachableProblems:records.filter(r=>r.families.some(f=>f!=='PointerStateBand')).length,directSpecializationProblems:records.filter(r=>r.specializations.length).length,
 specializationCount:records.reduce((sum,r)=>sum+r.specializations.length,0),familyConsumers:Object.fromEntries([...families].map(family=>[family,records.filter(r=>r.families.includes(family)).map(r=>r.number)])),records};
await writeFile('docs/component-v2-adoption.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({families:report.familyCount,reachableProblems:report.reachableProblems,primaryFamilies:report.primaryFamilyReachableProblems,directSpecializationProblems:report.directSpecializationProblems,total:report.totalProblems,specializations:report.specializationCount}));
