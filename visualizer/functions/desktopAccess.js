import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { Timestamp } from 'firebase-admin/firestore';
import { DEVICE_TTL, hash, validSecret, matches, desktopEntitlement } from './desktopPolicy.js';
const catalogue=JSON.parse(readFileSync(new URL('./desktopCatalog.json',import.meta.url),'utf8'));
// Dependency injection keeps the authentication/transaction paths testable without live accounts.
export function desktopHandlers({db,auth,fail,accountPro,clock=Date.now}) {
  const idOf=data=>{if(!validSecret(data?.id))throw fail('invalid-argument','Invalid sign-in request.');return data.id;};
  return {
    async begin(request) {
      const challenge=request.data?.challenge;
      if(!validSecret(challenge))throw fail('invalid-argument','Invalid challenge.');
      const now=clock(),ip=hash(String(request.rawRequest?.ip||'unknown')),limit=db.doc(`desktopSignInLimits/${ip}`);
      await db.runTransaction(async tx=>{const prior=(await tx.get(limit)).data();if(prior?.at>now-10000)throw fail('resource-exhausted','Wait before starting another sign-in.');tx.set(limit,{at:now,expireAt:Timestamp.fromMillis(now+DEVICE_TTL)});});
      const id=randomBytes(32).toString('hex'),code=randomBytes(4).toString('hex').toUpperCase();
      await db.doc(`desktopSignIns/${id}`).set({challenge,code,createdAt:now,expiresAt:now+DEVICE_TTL,expireAt:Timestamp.fromMillis(now+DEVICE_TTL),state:'pending'});
      return {id,code,expiresAt:now+DEVICE_TTL,url:`https://visualizer.pro/?desktopSignIn=${id}`};
    },
    async approve(request) {
      if(!request.auth || request.auth.token.firebase?.sign_in_provider!=='google.com')throw fail('unauthenticated','Sign in with Google on the website.');
      const id=idOf(request.data),ref=db.doc(`desktopSignIns/${id}`),now=clock();
      const user=await auth.getUser(request.auth.uid);if(user.disabled)throw fail('permission-denied','Account disabled.');
      await db.runTransaction(async tx=>{const data=(await tx.get(ref)).data();
        if(!data||data.expiresAt<=now||data.state!=='pending')throw fail('failed-precondition','This sign-in request has expired or was already used.');
        if(typeof request.data.code!=='string'||request.data.code.toUpperCase()!==data.code)throw fail('permission-denied','The code does not match the one in VS Code.');
        tx.update(ref,{uid:user.uid,state:'approved'});
      });return {approved:true};
    },
    async poll(request) {
      const id=idOf(request.data),ref=db.doc(`desktopSignIns/${id}`),now=clock();
      const result=await db.runTransaction(async tx=>{const data=(await tx.get(ref)).data();
        if(!data||data.expiresAt<=now||!matches(request.data.verifier,data.challenge))throw fail('permission-denied','Sign-in request expired or invalid.');
        if(data.lastPoll>now-1500)throw fail('resource-exhausted','Wait before polling again.');
        if(data.state==='used')throw fail('permission-denied','This request has already been exchanged.');
        if(data.state!=='approved'){tx.update(ref,{lastPoll:now});return null;}
        tx.update(ref,{state:'used',lastPoll:now});return data.uid;
      });
      if(!result)return {pending:true};
      const user=await auth.getUser(result);if(user.disabled)throw fail('permission-denied','Account disabled.');
      return {customToken:await auth.createCustomToken(result,{desktop:true})};
    },
    async status(request) {
      if(!request.auth || request.auth.token.desktop!==true)throw fail('unauthenticated','Sign in from the VS Code extension.');
      const user=await auth.getUser(request.auth.uid);
      if(user.disabled||!user.providerData.some(p=>p.providerId==='google.com'))throw fail('permission-denied','A Google account is required.');
      if(user.tokensValidAfterTime && Number(request.auth.token.auth_time||0)*1000 < Date.parse(user.tokensValidAfterTime))throw fail('unauthenticated','This sign-in has been revoked. Sign in again.');
      const now=clock(),data=(await db.doc(`accounts/${user.uid}`).get()).data();
      const account=accountPro({auth:{token:{email:user.email,email_verified:user.emailVerified}}},data,now);
      return desktopEntitlement(user,account,catalogue,now);
    }
  };
}
