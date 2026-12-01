const { PROBLEM_CATALOG_HEAD: H } = await import('../src/data/problemCatalog.head.generated.js');
const { PROBLEM_CATALOG_TAIL: T } = await import('../src/data/problemCatalog.tail.generated.js');
const all = [...H, ...T];
const FREE_MEDIUM = new Set(['2','3','11','15','33','49','53','56','62','78','98','102','198','200','238','2333']);
const isFree = (r) => (r[5] || []).includes('Basics') || r[4] === 'Easy' || FREE_MEDIUM.has(String(r[1]));
const free = all.filter(isFree).length;
const folders = new Set(all.map(r => r[0]));
console.log(JSON.stringify({ head: H.length, tail: T.length, total: all.length, uniqueFolders: folders.size, free, pro: all.length - free }));
