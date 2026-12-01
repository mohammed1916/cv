import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto((process.env.VIZ_TEST_URL||'http://127.0.0.1:5198')+'/tests/visualization-v2/adoption-fixture.html');
 const sequence=page.getByRole('region',{name:'Large sequence',exact:true});await sequence.waitFor();
 assert.equal(await sequence.locator('[data-chat-selectable]').count(),32);
 assert.equal(await page.locator('.matrix-grid__cell').count(),144);
 assert.equal(await page.locator('.record-state tbody tr').count(),32);
 await page.getByText('Empty grid: no cells to inspect.',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Visualization settings',exact:true}).click();const dialog=page.getByRole('dialog');
 await page.waitForFunction(()=>!document.querySelector('select[aria-label="Indices"]')?.disabled);
 await dialog.getByLabel('Indices',{exact:true}).selectOption('inside');assert.equal(await sequence.locator('.algorithm-sequence__cell .algorithm-sequence__index').count(),32);
 await dialog.getByLabel('Indices',{exact:true}).selectOption('hidden');assert.equal(await sequence.locator('.algorithm-sequence__index').count(),0);
 await dialog.getByLabel('Animate transitions',{exact:true}).uncheck();await dialog.getByRole('button',{name:'Close',exact:true}).click();
 assert.equal(await sequence.getAttribute('data-v2-motion'),'off');
 await page.getByRole('button',{name:'Seek last',exact:true}).click();
 await sequence.getByText('993–1000 of 1000',{exact:true}).waitFor();assert.equal(await sequence.locator('[data-index="1009"]').textContent(),'1998');
 const matrix=page.getByRole('region',{name:'Large matrix',exact:true});assert.equal(await matrix.locator('[data-row="24"][data-column="39"]').textContent(),'999[24,39]#999mid');
 assert.equal(await matrix.locator('.matrix-grid__cell').count(),24);
 assert.equal(await page.locator('.record-state [data-row="999"]').count(),2);
 await page.getByRole('button',{name:'Seek start',exact:true}).click();await sequence.getByText('1–32 of 1000',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Toggle all views',exact:true}).click();await page.getByRole('button',{name:'Visualization settings',exact:true}).click();await page.waitForFunction(()=>document.querySelector('select[aria-label="Indices"]')?.disabled===true);
 assert.equal(await dialog.getByLabel('Animate transitions',{exact:true}).isDisabled(),true);assert.deepEqual(errors,[]);
 console.log('PASS old import adoption, bounded sequence/table/matrix, global coordinates, live index/motion controls, empty grid and capability cleanup');
}finally{await browser.close();}
