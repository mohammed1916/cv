import test from 'node:test';
import assert from 'node:assert/strict';
import { getFirestore } from 'firebase-admin/firestore';
import { updatesSubscription, setUpdatesSubscription } from './index.js';

// Stubs the Firestore document store used by the update subscription callables.
const db = getFirestore();
const records = new Map();
db.doc = path => ({ path, get: async () => ({ data: () => records.get(path) }), set: async (data, options) => records.set(path, { ...(options?.merge ? records.get(path) : {}), ...data }) });

const request = (token, data = {}) => ({ auth: { uid: 'u1', token: { firebase: { sign_in_provider: 'google.com' }, ...token } }, data });

test('subscribing requires a verified Google email', async () => {
  await assert.rejects(setUpdatesSubscription.run(request({ email: 'a@example.com', email_verified: false }, { subscribed: true })), { code: 'failed-precondition' });
  assert.equal(records.has('updateSubscribers/u1'), false);
});

test('a verified subscriber is stored under the backend-only collection', async () => {
  const result = await setUpdatesSubscription.run(request({ email: 'Reader@Example.com', email_verified: true }, { subscribed: true }));
  assert.deepEqual(result, { subscribed: true, answered: true });
  assert.equal(records.get('updateSubscribers/u1').email, 'reader@example.com');
  assert.deepEqual(await updatesSubscription.run(request({ email_verified: true })), { subscribed: true, answered: true });
});

test('declining works without a verified email and is remembered', async () => {
  records.clear();
  assert.deepEqual(await setUpdatesSubscription.run(request({ email_verified: false }, { subscribed: false })), { subscribed: false, answered: true });
  assert.deepEqual(await updatesSubscription.run(request({})), { subscribed: false, answered: true });
});
