import test from 'node:test';
import assert from 'node:assert/strict';
import { signedInAccount } from './signedIn.js';

test('Google web sign-ins and backend-issued desktop sessions are accepted; other tokens are not', () => {
  assert.equal(signedInAccount({ firebase: { sign_in_provider: 'google.com' } }), true);
  assert.equal(signedInAccount({ firebase: { sign_in_provider: 'custom' }, desktop: true }), true);
  assert.equal(signedInAccount({ firebase: { sign_in_provider: 'custom' } }), false);
  assert.equal(signedInAccount({ firebase: { sign_in_provider: 'custom' }, desktop: 'true' }), false);
  assert.equal(signedInAccount({ firebase: { sign_in_provider: 'anonymous' }, desktop: true }), false);
  assert.equal(signedInAccount({ firebase: { sign_in_provider: 'password' } }), false);
  assert.equal(signedInAccount(undefined), false);
});
