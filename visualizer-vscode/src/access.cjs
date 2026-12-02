'use strict';
const {randomBytes,createHash}=require('node:crypto');
const API_KEY='AIzaSyBU4M339PPVUEdhG3LWLsAmMuMbmC4e5PQ'; // Public Firebase client configuration, not a secret.
const BASE='https://asia-south1-teemtreat-visualizer.cloudfunctions.net/';
const SECRET='visualizer.firebase.refreshToken';
const signedOut=()=>({signedIn:false,allowedProblems:[],playground:false,validUntil:0});
async function json(url,body,token){
 const form=url.startsWith('https://securetoken.googleapis.com/');
 const response=await fetch(url,{method:'POST',headers:{'Content-Type':form?'application/x-www-form-urlencoded':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},body:form?new URLSearchParams(body).toString():JSON.stringify(body),signal:AbortSignal.timeout(15000)});
 const data=await response.json();if(!response.ok||data.error)throw new Error(data.error?.message||'Account verification failed.');return data;
}
class DesktopAccess {
 constructor({secrets,openExternal,notify,request=json,now=Date.now,sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))}){Object.assign(this,{secrets,openExternal,notify,request,now,sleep});this.epoch=0;this.snapshot=signedOut();this.idToken=null;this.tokenExpires=0;this.signingIn=false;}
 call(name,data={},token){return this.request(BASE+name,{data},token).then(r=>r.result??r.data);}
 clear(){this.snapshot=signedOut();this.notify({type:'access',access:this.snapshot});}
 async signOut(){this.epoch++;this.idToken=null;this.tokenExpires=0;this.clear();await this.secrets.delete(SECRET);}
 async signIn(){
  if(this.signingIn)throw new Error('A sign-in request is already open. Finish it or sign out to cancel.');
  this.signingIn=true;const epoch=++this.epoch;
  try{
   const verifier=randomBytes(32).toString('hex'),challenge=createHash('sha256').update(verifier).digest('hex');
   const device=await this.call('desktopBeginSignIn',{challenge});
   if(epoch!==this.epoch)return;
   const url=new URL(device.url);if(url.origin!=='https://visualizer.pro'||url.searchParams.get('desktopSignIn')!==device.id)throw new Error('Invalid sign-in destination.');
   this.notify({type:'signInCode',code:device.code});await this.openExternal(device.url);
   const deadline=this.now()+5*60*1000;
   while(this.now()<deadline&&epoch===this.epoch){
    await this.sleep(2500);if(epoch!==this.epoch)return;
    const response=await this.call('desktopPollSignIn',{id:device.id,verifier});
    if(!response.customToken)continue;
    const tokens=await this.request(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=${API_KEY}`,{token:response.customToken,returnSecureToken:true});
    if(epoch!==this.epoch)return;
    await this.secrets.store(SECRET,tokens.refreshToken);if(epoch!==this.epoch){await this.secrets.delete(SECRET);return;}
    this.idToken=tokens.idToken;this.tokenExpires=this.now()+Number(tokens.expiresIn)*1000;
    await this.refresh();return;
   }
   if(epoch===this.epoch)throw new Error('Sign-in timed out. Start again.');
  }finally{this.signingIn=false;}
 }
 refresh(){if(!this.refreshing)this.refreshing=this._refresh().finally(()=>{this.refreshing=null;});return this.refreshing;}
 async _refresh(){
  const epoch=this.epoch;
  try{
   if(!this.idToken||this.tokenExpires<=this.now()+60000){
    const refreshToken=await this.secrets.get(SECRET);if(epoch!==this.epoch)return this.snapshot;
    if(!refreshToken){this.clear();return this.snapshot;}
    const token=await this.request(`https://securetoken.googleapis.com/v1/token?key=${API_KEY}`,{grant_type:'refresh_token',refresh_token:refreshToken});
    if(epoch!==this.epoch)return this.snapshot;
    this.idToken=token.id_token;this.tokenExpires=this.now()+Number(token.expires_in)*1000;
    if(token.refresh_token)await this.secrets.store(SECRET,token.refresh_token);
    if(epoch!==this.epoch){await this.secrets.delete(SECRET);return this.snapshot;}
   }
   const result=await this.call('desktopAccountStatus',{},this.idToken);
   if(epoch!==this.epoch)return this.snapshot;
   if(!result?.signedIn||!Array.isArray(result.allowedProblems)||!Number.isFinite(result.validUntil)||!Number.isFinite(result.serverNow)||result.validUntil<=result.serverNow)throw new Error('Invalid account response.');
   // Translate the server lease to the local clock; never extend it past five minutes.
   this.snapshot={...result,validUntil:this.now()+Math.min(300000,result.validUntil-result.serverNow)};
   this.notify({type:'access',access:this.snapshot});return this.snapshot;
  }catch(error){if(epoch===this.epoch)this.clear();throw error;}
 }
 async require(kind,number){
  const access=await this.refresh();
  if(!access.signedIn||access.validUntil<=this.now())throw new Error('Sign in to Visualizer to continue.');
  if(kind==='problem'&&!access.allowedProblems.includes(String(number)))throw new Error('This problem requires an active Pro plan.');
  if(kind==='playground'&&!access.playground)throw new Error('The code playground requires an active Pro plan.');
  return access;
 }
}
module.exports={DesktopAccess,signedOut};
