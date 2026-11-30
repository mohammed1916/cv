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

import { quotaFor, globalKey, QUOTAS, GLOBAL_DAILY_LIMIT, MAX_INPUT_CHARS, tokenPeriod, estimateTokens, TOKEN_BUDGET } from './chatProxy.js';

test('free users get 3 chats per UTC day; add-on users get 80 per UTC month', () => {
  assert.equal(QUOTAS.free.limit, 3);
  assert.equal(QUOTAS.ai.limit, 80);
  assert.equal(quotaFor('free', 'u1', Date.parse('2026-11-30T23:59:00Z')).key, 'u1_day_2026-11-30');
  assert.equal(quotaFor('ai', 'u1', Date.parse('2026-11-30T23:59:00Z')).key, 'u1_month_2026-11');
  assert.equal(quotaFor('ai', 'u1', Date.parse('2026-12-01T00:00:01Z')).key, 'u1_month_2026-12');
});
test('one global daily ceiling is shared by all users on that day', () => {
  assert.equal(globalKey(Date.parse('2026-11-30T10:00:00Z')), 'global_day_2026-11-30');
  assert.equal(GLOBAL_DAILY_LIMIT, 500);
});
test('a conversation over the input cap is rejected; output tokens are capped at 2048', () => {
  const big = 'x'.repeat(MAX_INPUT_CHARS);
  assert.throws(() => sanitizeChatRequest({ ...ok, messages: [{ role: 'user', content: big }, { role: 'user', content: 'more' }] }), /too long/);
  assert.equal(sanitizeChatRequest({ ...ok, max_tokens: 99999 }).max_tokens, 2048);
});

test('the Pro token budget is per user and per UTC month', () => {
  assert.equal(tokenPeriod('ai', 'u1', Date.parse('2026-11-30T12:00:00Z')).key, 'u1_ai_tokens_2026-11');
  assert.notEqual(tokenPeriod('ai', 'u1', 0).key, tokenPeriod('ai', 'u2', 0).key);
  assert.equal(TOKEN_BUDGET.ai.tokens, 640000);
});
test('the estimate charges input at about 3 characters per token plus the output allowance', () => {
  const clean = sanitizeChatRequest({ ...ok, messages: [{ role: 'user', content: 'x'.repeat(300) }], max_tokens: 100 });
  assert.equal(estimateTokens(clean), 100 + 100);
});
