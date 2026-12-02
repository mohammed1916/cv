// Education verification codes: pure helpers, kept separate from the Firebase code so they can be tested.
import { Buffer } from 'node:buffer';
import { createHash, randomInt, timingSafeEqual } from 'node:crypto';

export const OTP_TTL_MS = 10 * 60 * 1000;
export const OTP_RESEND_MS = 60 * 1000;
export const OTP_MAX_ATTEMPTS = 5;

// A six-digit code with leading zeros kept, e.g. "047291".
export function newCode() {
  return String(randomInt(0, 1000000)).padStart(6, '0');
}

// Stored instead of the code. Bound to the account so a code cannot be reused across accounts.
export function codeHash(uid, code) {
  return createHash('sha256').update(`${uid}:${code}`).digest('hex');
}

export function hashesMatch(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

// Accepts .edu, .edu.xx (e.g. uni.edu.au) and .ac.xx (e.g. uni.ac.uk). Mirrors src/access/policy.js.
export function isEducationEmail(email) {
  const domain = String(email || '').split('@').pop() || '';
  return /\.(edu|ac)(\.[a-z]{2})?$/i.test(domain);
}
