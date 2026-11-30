// Server-side relay to the NVIDIA chat endpoint. The API key lives in the NVIDIA_API_KEY Firebase secret and is
// read only here; it never reaches the browser. This module holds the pure request rules so they can be tested
// without the network.

export const NVIDIA_CHAT_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';

// Models the site may call. Anything else is rejected before a paid request is made.
export const ALLOWED_MODELS = new Set(['moonshotai/kimi-k3.1-pro']);
export const MAX_TOKENS_CAP = 4096;
export const REASONING_EFFORTS = ['low', 'medium', 'high'];
export const MAX_MESSAGES = 40;
export const MAX_CHARS_PER_MESSAGE = 8000;

// Accepts only plain text turns from the browser. Images, tools and other fields are dropped on purpose.
export function sanitizeChatRequest(body = {}) {
  const model = String(body.model || '');
  if (!ALLOWED_MODELS.has(model)) throw new RangeError(`Model not allowed: ${model || '(none)'}`);
  if (!Array.isArray(body.messages) || body.messages.length === 0) throw new RangeError('messages must be a non-empty list.');
  if (body.messages.length > MAX_MESSAGES) throw new RangeError(`At most ${MAX_MESSAGES} messages per request.`);
  const messages = body.messages.map((message, index) => {
    const role = message?.role;
    if (!['system', 'user', 'assistant'].includes(role)) throw new RangeError(`Message ${index} has an unknown role.`);
    const text = typeof message.content === 'string' ? message.content : null;
    if (text === null) throw new RangeError(`Message ${index} must be plain text.`);
    if (text.length > MAX_CHARS_PER_MESSAGE) throw new RangeError(`Message ${index} is too long.`);
    return { role, content: text };
  });
  const requested = Number(body.max_tokens ?? 1024);
  const maxTokens = Number.isFinite(requested) ? Math.min(Math.max(1, Math.floor(requested)), MAX_TOKENS_CAP) : 1024;
  const effort = REASONING_EFFORTS.includes(body.reasoning_effort) ? body.reasoning_effort : 'low';
  return { model, messages, max_tokens: maxTokens, stream: body.stream !== false, reasoning_effort: effort };
}

// The upstream body the server sends. Fixed fields only, so the caller cannot change the endpoint or add options.
export function upstreamBody(clean) {
  return { model: clean.model, messages: clean.messages, max_tokens: clean.max_tokens, stream: clean.stream, seed: 0, reasoning_effort: clean.reasoning_effort };
}
