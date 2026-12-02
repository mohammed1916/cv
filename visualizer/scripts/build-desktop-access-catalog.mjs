import {writeFile} from 'node:fs/promises';
import {PROBLEM_CATALOG_HEAD} from '../src/data/problemCatalog.head.generated.js';
import {PROBLEM_CATALOG_TAIL} from '../src/data/problemCatalog.tail.generated.js';
const entries=[...PROBLEM_CATALOG_HEAD,...PROBLEM_CATALOG_TAIL].map(row=>({number:String(row[1]),difficulty:row[4],tags:row[5]}));
if(new Set(entries.map(p=>p.number)).size!==entries.length)throw new Error('Duplicate catalogue IDs');
await writeFile(new URL('../functions/desktopCatalog.json',import.meta.url),JSON.stringify(entries));
console.log(`Generated server access metadata for ${entries.length} problems.`);
