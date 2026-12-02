const test=require('node:test');const assert=require('node:assert/strict');const {DesktopAccess}=require('../src/access.cjs');
function fixture(){let now=10000;const secrets=new Map(),messages=[],requests=[];const state={tier:'free',fail:false};const request=async(url,body)=>{requests.push({url,body});if(state.fail)throw new Error('Offline');if(url.includes('securetoken'))return {id_token:'private-id',refresh_token:'private-refresh',expires_in:3600};return {result:{signedIn:true,uid:'u',tier:state.tier,allowedProblems:state.tier==='pro'?['1','84']:['1'],playground:state.tier==='pro',serverNow:100000,validUntil:400000}};};const access=new DesktopAccess({secrets:{get:async k=>secrets.get(k),store:async(k,v)=>secrets.set(k,v),delete:async k=>secrets.delete(k)},notify:m=>messages.push(m),openExternal:async()=>{},request,now:()=>now});return {access,secrets,messages,requests,state,tick:ms=>{now+=ms;}};}
test('sign-in required; plan verified on each privileged operation, failures close access',async()=>{
 const f=fixture();await assert.rejects(f.access.require('problem','1'),/Sign in/);f.secrets.set('visualizer.firebase.refreshToken','saved-refresh');
 await f.access.require('problem','1');await assert.rejects(f.access.require('problem','84'),/Pro/);await assert.rejects(f.access.require('playground'),/Pro/);
 f.state.tier='pro';await f.access.require('playground');assert.equal(f.access.snapshot.validUntil,310000);
 f.state.fail=true;await assert.rejects(f.access.require('problem','1'),/Offline/);assert.equal(f.access.snapshot.signedIn,false);
 assert.ok(!JSON.stringify(f.messages).includes('private-refresh'));assert.ok(!JSON.stringify(f.messages).includes('private-id'));
});
test('logout deletes refresh credentials and stale requests cannot restore access',async()=>{
 const f=fixture();f.secrets.set('visualizer.firebase.refreshToken','saved-refresh');await f.access.refresh();let finish;
 f.access.request=()=>new Promise(resolve=>{finish=resolve;});const pending=f.access.refresh();await Promise.resolve();await f.access.signOut();finish({result:{signedIn:true,allowedProblems:['84'],serverNow:1,validUntil:1000}});await pending;
 assert.equal(f.access.snapshot.signedIn,false);assert.equal(f.secrets.size,0);
});
test('device verifier stays in host and custom token exchange stores only refresh credential',async()=>{
 const f=fixture();let secretSent=false;f.access.sleep=async()=>{};
 f.access.request=async(url,body)=>{
  if(url.endsWith('desktopBeginSignIn'))return {result:{id:'a'.repeat(64),code:'1234ABCD',url:'https://visualizer.pro/?desktopSignIn='+ 'a'.repeat(64)}};
  if(url.endsWith('desktopPollSignIn')){assert.match(body.data.verifier,/^[a-f0-9]{64}$/);secretSent=true;return {result:{customToken:'custom-secret'}};}
  if(url.includes('signInWithCustomToken'))return {idToken:'id-secret',refreshToken:'refresh-secret',expiresIn:'3600'};
  return {result:{signedIn:true,allowedProblems:['1'],serverNow:1,validUntil:300001}};
 };await f.access.signIn();assert.equal(secretSent,true);assert.equal(f.secrets.get('visualizer.firebase.refreshToken'),'refresh-secret');assert.ok(!JSON.stringify(f.messages).includes('secret'));assert.equal(f.access.snapshot.signedIn,true);
});
