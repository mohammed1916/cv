import test from 'node:test';import assert from 'node:assert/strict';
import {desktopHandlers} from './desktopAccess.js';import {desktopEntitlement,hash,FREE_NUMBERS,FREE_MEDIUM_NUMBERS} from './desktopPolicy.js';
import {NEETCODE_FREE_NUMBERS,FREE_MEDIUM} from '../src/access/policy.js';
const now=1700000000000;
const catalogue=[{number:'1',difficulty:'Easy',tags:[]},{number:'53',difficulty:'Medium',tags:[]},{number:'84',difficulty:'Hard',tags:[]},{number:'B1',difficulty:'Easy',tags:['Basics']}];
test('desktop free rules match website policy and education requires verification',()=>{
 assert.deepEqual(FREE_NUMBERS,[...NEETCODE_FREE_NUMBERS]);assert.deepEqual(FREE_MEDIUM_NUMBERS,[...FREE_MEDIUM]);
 assert.deepEqual(desktopEntitlement({uid:'u',email:'a@uni.edu',emailVerified:false},{},catalogue,now).allowedProblems,['1']);
 assert.deepEqual(desktopEntitlement({uid:'u',email:'a@uni.edu',emailVerified:true},{},catalogue,now).allowedProblems,['1','53','B1']);
});
test('paid, trial, expiry and complimentary use server entitlement and cap verification lease',()=>{
 const user={uid:'u'};
 assert.equal(desktopEntitlement(user,{pro:true,expiresAt:now-1},catalogue,now).playground,false);
 const trial=desktopEntitlement(user,{pro:true,expiresAt:now+1000,trialActive:true},catalogue,now);assert.equal(trial.validUntil,now+1000);assert.equal(trial.allowedProblems.length,4);assert.equal(trial.trial,true);
 assert.equal(desktopEntitlement(user,{pro:true,complimentary:true},catalogue,now).tier,'pro');
});
function fixture(){
 const store=new Map();let time=now;const ref=path=>({path,async get(){return {data:()=>store.get(path)};},async set(value){store.set(path,value);}});
 const db={doc:ref,async runTransaction(fn){return fn({get:r=>r.get(),set:(r,d)=>store.set(r.path,d),update:(r,d)=>store.set(r.path,{...store.get(r.path),...d})});}};
 const auth={getUser:async uid=>({uid,email:'a@example.com',emailVerified:true,providerData:[{providerId:'google.com'}]}),createCustomToken:async(uid,claims)=>`${uid}:${claims.desktop}`};
 const handlers=desktopHandlers({db,auth,clock:()=>time,fail:(code,message)=>Object.assign(new Error(message),{code}),accountPro:()=>({pro:false})});
 return {handlers,store,auth,tick:ms=>{time+=ms;}};
}
test('device sign-in requires browser Google approval, matching code and verifier, and is single-use',async()=>{
 const f=fixture(),verifier='a'.repeat(64),device=await f.handlers.begin({data:{challenge:hash(verifier)},rawRequest:{ip:'127.0.0.1'}});
 await assert.rejects(f.handlers.approve({data:{id:device.id,code:device.code}}),/Google/);
 const auth={uid:'user',token:{firebase:{sign_in_provider:'google.com'}}};
 await assert.rejects(f.handlers.approve({auth,data:{id:device.id,code:'BAD'}}),/match/);
 await f.handlers.approve({auth,data:{id:device.id,code:device.code}});
 await assert.rejects(f.handlers.poll({data:{id:device.id,verifier:'b'.repeat(64)}}),/invalid/);
 assert.equal((await f.handlers.poll({data:{id:device.id,verifier}})).customToken,'user:true');f.tick(2000);
 await assert.rejects(f.handlers.poll({data:{id:device.id,verifier}}),/already/);
});
test('expired requests and repeated begin are rejected; desktop status rejects forged client tier',async()=>{
 const f=fixture(),verifier='a'.repeat(64),device=await f.handlers.begin({data:{challenge:hash(verifier)},rawRequest:{ip:'127.0.0.1'}});
 await assert.rejects(f.handlers.begin({data:{challenge:hash(verifier)},rawRequest:{ip:'127.0.0.1'}}),/Wait/);
 f.tick(300001);await assert.rejects(f.handlers.poll({data:{id:device.id,verifier}}),/expired/);
 await assert.rejects(f.handlers.status({data:{pro:true},auth:{uid:'u',token:{}}}),/Sign in/);
 const status=await f.handlers.status({data:{pro:true},auth:{uid:'u',token:{desktop:true}}});assert.equal(status.tier,'free');assert.equal(status.playground,false);
});
test('disabled users and revoked sign-ins cannot renew access',async()=>{
 const f=fixture(),request={auth:{uid:'u',token:{desktop:true,auth_time:1}}};
 f.auth.getUser=async()=>({uid:'u',disabled:true,providerData:[{providerId:'google.com'}]});await assert.rejects(f.handlers.status(request),/Google/);
 f.auth.getUser=async()=>({uid:'u',providerData:[{providerId:'google.com'}],tokensValidAfterTime:new Date(now).toISOString()});await assert.rejects(f.handlers.status(request),/revoked/);
});
