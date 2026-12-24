// Consume a pinned, portable package; no dependency on a sibling checkout at runtime.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const runtime = require.resolve('@visualizer/local-studio');
const web = path.resolve(path.dirname(runtime),'../web');
const target = fileURLToPath(new URL('../public/studio/',import.meta.url));
fs.mkdirSync(target,{recursive:true});
for (const file of ['index.html','studio.css','runtime.js','renderer.js','app.js']) fs.copyFileSync(path.join(web,file),path.join(target,file));
console.log('Prepared shared local Studio assets at /studio/index.html');
