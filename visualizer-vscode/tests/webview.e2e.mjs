import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {createRequire} from 'node:module';import path from 'node:path';import {fileURLToPath} from 'node:url';import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);const {html}=require('../src/html.cjs');
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(fileURLToPath(new URL('../dist/',import.meta.url))); 
const manifest=JSON.parse(await readFile(path.join(root,'.vite/manifest.json'),'utf8'));const entry=Object.values(manifest).find(e=>e.isEntry);
const server=createServer(async(req,res)=>{try{
 const origin=`http://127.0.0.1:${server.address().port}`;
 if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end(html({source:origin,script:origin+'/'+entry.file,styles:(entry.css||[]).map(f=>origin+'/'+f),base:origin+'/'}));return;}
 const file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,origin).pathname));if(!file.startsWith(root+path.sep))throw new Error('invalid path');
 res.setHeader('Content-Type',file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':'application/octet-stream');res.end(await readFile(file));
 }catch{res.writeHead(404);res.end();}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1100,height:900},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.addInitScript(()=>{window.sent=[];let state={};window.acquireVsCodeApi=()=>({postMessage:m=>{window.sent.push(m);if(m.type==='openProblem'&&window.testAccess?.allowedProblems.includes(m.number))setTimeout(()=>window.postMessage({type:'problemAuthorized',number:m.number,validUntil:window.testAccess.validUntil},'*'),0);},getState:()=>state,setState:s=>state=s});});
try{
 await page.goto(`http://127.0.0.1:${server.address().port}/`);
 await page.waitForFunction(()=>window.sent.some(m=>m.type==='ready'));
 await page.evaluate(()=>window.postMessage({type:'trust',trusted:true},'*'));
 await page.getByRole('heading',{name:'Sign in to Visualizer',exact:true}).waitFor();assert.equal(await page.locator('.ms-cell').count(),0);
 await page.evaluate(()=>{window.testAccess={signedIn:true,tier:'pro',playground:true,allowedProblems:['1','53','84','61','1606','1610','1618'],validUntil:Date.now()+300000};window.postMessage({type:'access',access:window.testAccess},'*');});
 await page.locator('.algorithm-workspace__playback, .ms-cell, [data-component-v2]').first().waitFor();console.log('PASS initial catalogue mount');
 for(const id of ['84','61','1606','1610','1618','53']){
  await page.getByLabel('Find a problem').fill(id);await page.locator('.catalogue-picker select').selectOption(id);
  await page.locator('.algorithm-workspace__playback, .ms-cell, [data-component-v2]').first().waitFor();
  assert.equal(await page.getByRole('heading',{name:'Visualizer unavailable'}).count(),0);console.log('PASS catalogue',id);
 }
 await page.getByRole('button',{name:'Code playground',exact:true}).click();
 await page.getByRole('button',{name:'Preview bundled example'}).click();
 await page.getByLabel('Playground frame').waitFor();
 assert.ok(Number(await page.getByLabel('Playground frame').getAttribute('max'))>=4);
 await page.getByLabel('Playground frame').fill(await page.getByLabel('Playground frame').getAttribute('max'));
 await page.getByText('Visit D',{exact:true}).waitFor();
 // A fresh editor run resets frames and preserves duplicate values in the upstream runtime.
 await page.evaluate(()=>window.postMessage({type:'run',name:'unsaved.js',source:'const a=viz.array("Items",[7,7]); viz.step("Duplicates",()=>a.set(1,9));'},'*'));
 await page.getByText('unsaved.js',{exact:true}).waitFor();
 await page.getByLabel('Playground frame').fill(await page.getByLabel('Playground frame').getAttribute('max'));
 await page.getByText('Duplicates',{exact:true}).waitFor();
 const {runPython}=require('../src/local.cjs');
 const trace=await runPython({runner:path.join(root,'python-runner.py'),source:'def total(nums):\n    acc=0\n    for n in nums:\n        acc+=n\n    return acc',input:{nums:[2,3,4]}});
 await page.evaluate(trace=>{window.postMessage({type:'pythonStart',name:'native.py'},'*');window.postMessage({type:'pythonResult',trace,name:'native.py'},'*');},trace);
 await page.getByText('native.py',{exact:true}).waitFor();
 assert.ok(Number(await page.getByLabel('Playground frame').getAttribute('max'))>0);
 assert.ok(await page.locator('.playground-visual-card').count()>0);
 // Tight loops are killed by the disposable worker timeout, without hanging the webview.
 await page.evaluate(()=>window.postMessage({type:'run',name:'loop.js',source:'while(true){}'},'*'));
 await page.getByRole('alert').filter({hasText:'execution limit'}).waitFor({timeout:6000});
 await page.getByText('Ask AI · code and visual context').click();await page.getByRole('button',{name:'Ask',exact:true}).click();
 await page.waitForFunction(()=>window.sent.some(m=>m.type==='ask'));
 const request=await page.evaluate(()=>window.sent.find(m=>m.type==='ask'));assert.equal(request.includeEditor,false);assert.ok(request.context.length<16000);
 await page.evaluate(()=>{window.postMessage({type:'aiStart',model:'Fixture'},'*');window.postMessage({type:'aiChunk',text:'<script>unsafe()</script> is plain response text.'},'*');window.postMessage({type:'aiDone',draftId:'review-1'},'*');});
 await page.getByRole('button',{name:'Open code proposal for review'}).click();
 assert.ok(await page.evaluate(()=>window.sent.some(m=>m.type==='openDraft'&&m.id==='review-1')));
 assert.equal(await page.locator('.extension-ai script').count(),0);
 await page.setViewportSize({width:390,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 await page.evaluate(()=>window.postMessage({type:'access',access:{signedIn:true,tier:'free',playground:false,allowedProblems:['1'],validUntil:Date.now()+300000}},'*'));
 await page.getByText('Your current plan does not include the playground. Open Plans to upgrade.').waitFor();assert.equal(await page.locator('.playground-visual-card').count(),0);
 await page.evaluate(()=>window.postMessage({type:'access',access:{signedIn:false,allowedProblems:[],playground:false,validUntil:0}},'*'));
 await page.getByRole('heading',{name:'Sign in to Visualizer',exact:true}).waitFor();
 assert.deepEqual(errors,[]);
 console.log('PASS bundled catalogue scenes, CSP blob worker, editor run, playback, timeout, AI bridge/review and narrow layout; no screenshots.');
}catch(error){console.error('PAGE ERRORS',errors);console.error((await page.locator('body').innerText()).slice(0,4500));throw error;}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
