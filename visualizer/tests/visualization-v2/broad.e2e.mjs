import {readFile,writeFile} from 'node:fs/promises';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
let cases=JSON.parse(await readFile(new URL('./broad-cases.json',import.meta.url),'utf8'));
const previous=process.env.RETRY_FAILED ? JSON.parse(await readFile(new URL('../../docs/component-v2-browser-results.json',import.meta.url),'utf8')) : null;
if(previous)cases=cases.filter(c=>previous.results.some(r=>r.number===c.number&&!r.pass));
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1200,height:900},reducedMotion:'reduce'});
const results=[];let errors=[];page.on('pageerror',error=>errors.push(error.message));
const root=(process.env.VIZ_TEST_URL||'http://127.0.0.1:5198')+'/tests/visualization-v2/broad.html';
try{
 for(const entry of cases){
  errors=[];let failure=null,mounted=[];
  try{
   await page.goto(`${root}?problem=${entry.number}`,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>document.querySelector('[data-component-v2]')||document.querySelector('[data-test-error]'),{},{timeout:12000});
   const boundary=await page.locator('[data-test-error]').allTextContents();if(boundary.length)throw new Error(boundary.join('; '));
   // Check a real frame transition where the workspace exposes a timeline.
   const timeline=page.locator('input[aria-label="Algorithm timeline"]:visible').first();
   if(await timeline.count()){const max=Number(await timeline.getAttribute('max'));if(max>0){await timeline.fill(String(Math.min(max,2)));await timeline.dispatchEvent('change');await timeline.fill('0');await timeline.dispatchEvent('change');}}
   mounted=await page.locator('[data-component-v2]').evaluateAll(nodes=>[...new Set(nodes.map(node=>node.dataset.componentV2))]);
   if(!mounted.length)throw new Error('No upgraded family mounted');
   if(errors.length)throw new Error(errors.join('; '));
  }catch(error){failure=error.message.slice(0,1800);}
  results.push({...entry,mounted,pass:!failure,failure});
  if(failure)console.log(`FAIL #${entry.number}: ${failure.split('\n')[0]}`);
  if(results.length%10===0)console.log(`Checked ${results.length}/${cases.length}; ${results.filter(r=>r.pass).length} passed`);
 }
}finally{await browser.close();}
if(previous){for(const result of previous.results)if(!results.some(r=>r.number===result.number))results.push(result);results.sort((a,b)=>a.number-b.number);}
const report={tested:results.length,passed:results.filter(r=>r.pass).length,failed:results.filter(r=>!r.pass).length,mountedFamilies:[...new Set(results.filter(r=>r.pass).flatMap(r=>r.mounted))].sort(),results};
await writeFile(new URL('../../docs/component-v2-browser-results.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({tested:report.tested,passed:report.passed,failed:report.failed,families:report.mountedFamilies.length}));
if(report.failed)process.exitCode=1;
