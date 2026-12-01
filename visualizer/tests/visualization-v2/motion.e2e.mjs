import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'no-preference'});
const errors=[];page.on('pageerror',error=>errors.push(error.message));
try{
 await page.goto((process.env.VIZ_TEST_URL||'http://127.0.0.1:5198')+'/tests/visualization-v2/motion.html');
 const stack=page.getByRole('region',{name:'Animated stack',exact:true});await stack.waitFor();
 assert.equal(await stack.getAttribute('data-motion'),'on');
 const heapNode=page.getByRole('img',{name:'Moving heap',exact:true}).locator('[data-node-id="a"]');
 const heapBefore=await heapNode.evaluate(el=>getComputedStyle(el).transform);
 await page.getByRole('button',{name:'Push / enqueue',exact:true}).click();
 const pushed=stack.locator('[data-container-id="stack"] [data-entity-id="a"]');await pushed.waitFor();
 // Inspect the real interpolated transform; a final DOM snapshot alone cannot prove animation happened.
 await page.waitForFunction(()=>{const node=document.querySelector('[aria-label="Animated stack"] [data-container-id="stack"] [data-entity-id="a"]');return node&&node.style.transform&&node.style.transform!=='none';},{},{timeout:2000});
 await page.waitForFunction(()=>{const node=document.querySelector('[aria-label="Animated stack"] [data-container-id="stack"] [data-entity-id="a"]');return node&&(!node.style.transform||node.style.transform==='none');},{},{timeout:5000});
 assert.notEqual(await heapNode.evaluate(el=>getComputedStyle(el).transform),heapBefore);
 await page.getByRole('button',{name:'Pop / dequeue',exact:true}).click();
 await stack.locator('[data-container-id="outgoing"] [data-entity-id="a"][data-present="true"]').waitFor();
 await page.getByRole('region',{name:'Animated queue',exact:true}).locator('[data-container-id="outgoing"] [data-entity-id="a"][data-present="true"]').waitFor();
 // Rapid changes must settle to the requested frame, never a queued animation callback.
 await page.getByRole('button',{name:'Seek backward',exact:true}).click();await page.getByRole('button',{name:'Push / enqueue',exact:true}).click();await page.getByRole('button',{name:'New run',exact:true}).click();
 assert.equal(await stack.locator('[data-container-id="incoming"] [data-entity-id="a"][data-present="true"]').count(),1);
 assert.equal(await stack.locator('[data-container-id="outgoing"] [data-entity-id="a"][data-present="true"]').count(),0);
 await page.getByRole('button',{name:'Visualization settings',exact:true}).click();await page.getByRole('dialog').getByLabel('Animate transitions',{exact:true}).uncheck();await page.getByRole('dialog').getByRole('button',{name:'Close',exact:true}).click();
 assert.equal(await stack.getAttribute('data-motion'),'off');
 await page.getByRole('button',{name:'Push / enqueue',exact:true}).click();
 await page.waitForFunction(()=>{const node=document.querySelector('[aria-label="Animated stack"] [data-container-id="stack"] [data-entity-id="a"]');return node&&(!node.style.transform||node.style.transform==='none');});
 const list=page.getByRole('region',{name:'Paged linked list navigation',exact:true});
 await list.getByText('links cross this page boundary',{exact:false}).click();await list.getByText('n15 → n16',{exact:false}).waitFor();
 await list.getByRole('button',{name:'Next',exact:true}).click();await list.getByText('Nodes 16–31 of 40.',{exact:false}).waitFor();
 const intervals=page.getByRole('region',{name:'Paged intervals',exact:true});await intervals.getByRole('button',{name:'Next',exact:true}).click();await intervals.getByText('Intervals 16–31 of 40',{exact:true}).waitFor();
 await page.emulateMedia({reducedMotion:'reduce'});await page.getByRole('button',{name:'Visualization settings',exact:true}).click();await page.getByRole('dialog').getByLabel('Animate transitions',{exact:true}).check();await page.getByRole('dialog').getByRole('button',{name:'Close',exact:true}).click();
 assert.equal(await stack.getAttribute('data-motion'),'off');assert.deepEqual(errors,[]);
 console.log('PASS actual Framer interpolation, stack/queue transfers and heap movement, rapid seek, new run, settings/reduced-motion override, list boundaries and interval pagination');
}finally{await browser.close();}
