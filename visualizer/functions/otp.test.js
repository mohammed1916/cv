import test from 'node:test';
import assert from 'node:assert/strict';
import { newCode, codeHash, hashesMatch, isEducationEmail, OTP_MAX_ATTEMPTS, OTP_TTL_MS } from './otp.js';

test('codes are six digits and keep leading zeros', () => {
  for (let i = 0; i < 200; i++) assert.match(newCode(), /^\d{6}$/);
  assert.equal(OTP_MAX_ATTEMPTS, 5);
  assert.equal(OTP_TTL_MS, 10 * 60 * 1000);
});

test('a code only matches for the account it was issued to', () => {
  const hash = codeHash('user-a', '047291');
  assert.equal(hashesMatch(hash, codeHash('user-a', '047291')), true);
  assert.equal(hashesMatch(hash, codeHash('user-a', '047292')), false);
  assert.equal(hashesMatch(hash, codeHash('user-b', '047291')), false);
});

test('education emails: .edu, .edu.xx and .ac.xx only', () => {
  assert.equal(isEducationEmail('student@college.edu'), true);
  assert.equal(isEducationEmail('student@uni.edu.au'), true);
  assert.equal(isEducationEmail('student@uni.ac.uk'), true);
  assert.equal(isEducationEmail('someone@gmail.com'), false);
  assert.equal(isEducationEmail('someone@edu-tools.com'), false);
});
