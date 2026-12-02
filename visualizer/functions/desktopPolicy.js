import { Buffer } from 'node:buffer';
import { createHash, timingSafeEqual } from 'node:crypto';
export const DEVICE_TTL = 5 * 60 * 1000;
export const ACCESS_TTL = 5 * 60 * 1000;
export const FREE_NUMBERS = ['217','242','1','49','347','271','238','36','128','125','167','15','11','42','121'];
export const FREE_MEDIUM_NUMBERS = ['2','3','11','15','33','49','53','56','62','78','98','102','198','200','238','2333'];
export function education(user) { return user.emailVerified === true && /\.(edu|ac)(\.[a-z]{2})?$/i.test(String(user.email||'').split('@').pop()); }
export function hash(value) { return createHash('sha256').update(value).digest('hex'); }
export function validSecret(value) { return typeof value === 'string' && /^[a-f0-9]{64}$/.test(value); }
export function matches(secret, expected) { return validSecret(secret) && validSecret(expected) && timingSafeEqual(Buffer.from(hash(secret),'hex'),Buffer.from(expected,'hex')); }
export function desktopEntitlement(user, account, catalogue, now=Date.now()) {
  const pro = Boolean(account.pro && (account.complimentary || Number(account.expiresAt)>now));
  const edu=education(user);
  const allowedProblems = catalogue.filter(p=> pro || (edu ? p.tags.includes('Basics') || p.difficulty==='Easy' || FREE_MEDIUM_NUMBERS.includes(p.number) : FREE_NUMBERS.includes(p.number))).map(p=>p.number);
  return {signedIn:true,uid:user.uid,email:user.email||'',tier:pro?'pro':edu?'education':'free',playground:pro,
    allowedProblems,serverNow:now,validUntil:Math.min(now+ACCESS_TTL,pro&&!account.complimentary?Number(account.expiresAt):Infinity),
    accountExpiresAt:account.expiresAt||null,trial:account.trialActive===true};
}
