import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const base=(process.env.VIZ_TEST_URL || 'http://127.0.0.1:5198')+'/tests/visualization-v2/workspace.html';
try {
 for(const id of ['53','55','56','61','69','84','103','1606','1608','1610','1615','1618']){
  await page.goto(`${base}?problem=${id}`);
  const summary=page.locator('.viz2-supporting summary').first();await summary.waitFor();
  // A closed auxiliary panel does not render or mount the additional scene.
  assert.equal(await page.locator('.viz2-support').count(),0);
  await summary.click();await page.locator('.viz2-support').first().waitFor();
  const frame=page.locator('.viz2-support').first();
  await page.getByText('Playback options',{exact:false}).click();
  const timeline=page.getByRole('slider',{name:'Algorithm timeline',exact:true}).first();
  await timeline.fill('2');await timeline.dispatchEvent('change');
  await page.waitForFunction(()=>document.querySelector('.viz2-support')?.dataset.vizFrame==='2');
  await timeline.fill('0');await timeline.dispatchEvent('change');
  await page.waitForFunction(()=>document.querySelector('.viz2-support')?.dataset.vizFrame==='0');
  await page.getByRole('button',{name:'Visualization settings',exact:true}).click();
  const dialog=page.getByRole('dialog');
  if(['53','55','84','103','1606','1608','1610','1618'].includes(id)){
   await dialog.getByLabel('Indices',{exact:true}).selectOption('hidden');
   assert.equal(await frame.locator('.viz2-slot>small,.viz2-cell>small').count(),0);
   await dialog.getByLabel('Indices',{exact:true}).selectOption('inside');
   assert.ok(await frame.locator('.viz2-cell>small').count()>0);
  } else assert.equal(await dialog.getByLabel('Indices',{exact:true}).isDisabled(),true);
  if(id==='1615'){
   await dialog.getByLabel('Node degrees',{exact:true}).uncheck();assert.equal(await frame.locator('text').filter({hasText:'degree'}).count(),0);
   await dialog.getByLabel('Node degrees',{exact:true}).check();assert.ok(await frame.locator('text').filter({hasText:'degree'}).count()>0);
  } else assert.equal(await dialog.getByLabel('Node degrees',{exact:true}).isDisabled(),true);
  await dialog.getByRole('button',{name:'Reset settings'}).click();await dialog.getByRole('button',{name:'Close',exact:true}).click();
  if(id==='53'){
   await page.locator('.algorithm-workspace__input textarea').fill('[4,-1,2]');
   await page.getByRole('button',{name:'Run input',exact:true}).click();
   await page.waitForFunction(()=>document.querySelectorAll('.viz2-support .viz2-cell').length===3);
   assert.equal(await frame.getAttribute('data-viz-frame'),'0');
   assert.match(await frame.innerText(),/Best sum 4/);
  }
  if(id==='1606') assert.match(await frame.innerText(),/Drop the request if none is free/);
  // Supporting view remains horizontally contained even if the older scene has its own layout.
  const contained=await frame.evaluate(el=>el.scrollWidth<=el.clientWidth+1);assert.equal(contained,true,`supporting view ${id}`);
  console.log(`PASS supporting adapter ${id}: initial, seek, settings, containment`);
 }
 await page.setViewportSize({width:1440,height:1000});await page.goto(`${base}?problem=53`);
 await page.locator('.viz2-supporting summary').first().click();await page.locator('.viz2-support').first().waitFor();
 assert.deepEqual(errors,[]);
 console.log('PASS desktop portal context and no runtime errors');
} finally {await browser.close();}
