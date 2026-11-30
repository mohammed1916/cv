// Server-side relay to the NVIDIA chat endpoint. The API key lives in the NVIDIA_API_KEY Firebase secret and is
// read only here; it never reaches the browser. This module holds the pure request rules so they can be tested
// without the network.

export const NVIDIA_CHAT_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';

// Models the site may call. Anything else is rejected before a paid request is made.
export const ALLOWED_MODELS = new Set(['moonshotai/kimi-k3.1-pro']);
export const MAX_TOKENS_CAP = 2048;
export const REASONING_EFFORTS = ['low', 'medium', 'high'];
export const MAX_MESSAGES = 40;
export const MAX_CHARS_PER_MESSAGE = 8000;
export const MAX_INPUT_CHARS = 24000; // about 6,000 tokens of context per chat
// Quotas. Free: 3 chats per UTC day. AI add-on (Rs 299 a month): 80 chats per calendar month.
export const QUOTAS = { free: { per: 'day', limit: 3 }, ai: { per: 'month', limit: 80 } };
// Pro (AI add-on) budget: 640,000 tokens a month. That covers 80 worst-case chats (6k input + 2k output each).
export const TOKEN_BUDGET = { ai: { per: 'month', tokens: 640000 } };
// One global daily request ceiling, shared by every user, so a busy day cannot exhaust the trial.
export const GLOBAL_DAILY_LIMIT = 500;

// Accepts only plain text turns from the browser. Images, tools and other fields are dropped on purpose.
export function sanitizeChatRequest(body = {}) {
  const model = String(body.model || '');
  if (!ALLOWED_MODELS.has(model)) throw new RangeError(`Model not allowed: ${model || '(none)'}`);
  if (!Array.isArray(body.messages) || body.messages.length === 0) throw new RangeError('messages must be a non-empty list.');
  if (body.messages.length > MAX_MESSAGES) throw new RangeError(`At most ${MAX_MESSAGES} messages per request.`);
  let total = 0;
  const messages = body.messages.map((message, index) => {
    const role = message?.role;
    if (!['system', 'user', 'assistant'].includes(role)) throw new RangeError(`Message ${index} has an unknown role.`);
    const text = typeof message.content === 'string' ? message.content : null;
    if (text === null) throw new RangeError(`Message ${index} must be plain text.`);
    if (text.length > MAX_CHARS_PER_MESSAGE) throw new RangeError(`Message ${index} is too long.`);
    total += text.length;
    if (total > MAX_INPUT_CHARS) throw new RangeError('The conversation is too long. Start a new chat.');
    return { role, content: text };
  });
  const requested = Number(body.max_tokens ?? 1024);
  const maxTokens = Number.isFinite(requested) ? Math.min(Math.max(1, Math.floor(requested)), MAX_TOKENS_CAP) : 1024;
  const effort = REASONING_EFFORTS.includes(body.reasoning_effort) ? body.reasoning_effort : 'low';
  return { model, messages, max_tokens: maxTokens, stream: body.stream !== false, reasoning_effort: effort };
}

// The upstream body the server sends. Fixed fields only, so the caller cannot change the endpoint or add options.
// The usage key and limit for a tier. Free counts per UTC day; the add-on counts per UTC month.
export function quotaFor(tier, uid, now = Date.now()) {
  const quota = QUOTAS[tier] ?? QUOTAS.free;
  const iso = new Date(now).toISOString();
  const period = quota.per === 'day' ? iso.slice(0, 10) : iso.slice(0, 7);
  return { key: `${uid}_${quota.per}_${period}`, limit: quota.limit, tier };
}

// Conservative estimate charged before the call: about 3 characters per token, plus the output allowance.
export function estimateTokens(clean) {
  const chars = clean.messages.reduce((sum, message) => sum + message.content.length, 0);
  return Math.ceil(chars / 3) + clean.max_tokens;
}

export function tokenPeriod(tier, uid, now = Date.now()) {
  return { key: `${uid}_${tier}_tokens_${new Date(now).toISOString().slice(0, 7)}` };
}

export function globalKey(now = Date.now()) {
  return `global_day_${new Date(now).toISOString().slice(0, 10)}`;
}

export function upstreamBody(clean) {
  return { model: clean.model, messages: clean.messages, max_tokens: clean.max_tokens, stream: clean.stream, seed: 0, reasoning_effort: clean.reasoning_effort };
}
