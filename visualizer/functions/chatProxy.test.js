import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeChatRequest, upstreamBody, ALLOWED_MODELS, MAX_TOKENS_CAP } from './chatProxy.js';

const ok = { model: 'moonshotai/kimi-k3.1-pro', messages: [{ role: 'user', content: 'hi' }] };

test('accepts a plain text turn for an allowed model', () => {
  const clean = sanitizeChatRequest(ok);
  assert.equal(clean.model, ok.model);
  assert.deepEqual(clean.messages, [{ role: 'user', content: 'hi' }]);
});
test('rejects models outside the allowlist before any paid call', () => {
  assert.throws(() => sanitizeChatRequest({ ...ok, model: 'other/model' }), /not allowed/);
});
test('drops image and tool parts: only text content is accepted', () => {
  assert.throws(() => sanitizeChatRequest({ ...ok, messages: [{ role: 'user', content: [{ type: 'text', text: 'x' }] }] }), /plain text/);
});
test('caps tokens and message counts', () => {
  assert.equal(sanitizeChatRequest({ ...ok, max_tokens: 10 ** 9 }).max_tokens, MAX_TOKENS_CAP);
  assert.throws(() => sanitizeChatRequest({ ...ok, messages: Array.from({ length: 41 }, () => ({ role: 'user', content: 'a' })) }), /At most/);
});
test('upstream body has fixed fields only', () => {
  const body = upstreamBody({ ...sanitizeChatRequest(ok), extra: 'x' });
  assert.deepEqual(Object.keys(body).sort(), ['max_tokens', 'messages', 'model', 'reasoning_effort', 'seed', 'stream']);
  assert.ok(ALLOWED_MODELS.has(body.model));
});
