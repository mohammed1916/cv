// Compact mastery progress. One bit per mastery step, addressed by stable ids:
//   bit = problemNumber * SLOTS + stepOrder
// Problem numbers do not change when the map is rebuilt, so bit positions stay valid.
// Only ladder steps are stored; a pattern is complete when every ladder under it is complete.

export const SLOTS = 8;

export function bitIndex(problemNumber, order) {
  const n = Number(problemNumber);
  if (!Number.isInteger(n) || n < 0) throw new RangeError(`bad problem number ${problemNumber}`);
  if (!Number.isInteger(order) || order < 0 || order >= SLOTS) throw new RangeError(`step ${order} outside 0..${SLOTS - 1}`);
  return n * SLOTS + order;
}

export function createBits(byteLength = 0) {
  return new Uint8Array(byteLength);
}

function ensure(bytes, index) {
  const need = (index >> 3) + 1;
  if (bytes.length >= need) return bytes;
  const grown = new Uint8Array(Math.max(need, bytes.length * 2));
  grown.set(bytes);
  return grown;
}

export function setBit(bytes, index, on) {
  const next = ensure(bytes, index);
  const byte = index >> 3;
  const mask = 1 << (index & 7);
  next[byte] = on ? next[byte] | mask : next[byte] & ~mask;
  return next;
}

export function getBit(bytes, index) {
  const byte = index >> 3;
  if (byte >= bytes.length) return false;
  return (bytes[byte] & (1 << (index & 7))) !== 0;
}

// Union of two progress sets. Used when a device loads the account copy:
// ticks made on either side are kept.
export function mergeBits(a, b) {
  const out = new Uint8Array(Math.max(a.length, b.length));
  out.set(a);
  for (let i = 0; i < b.length; i++) out[i] |= b[i];
  return out;
}

export function countBits(bytes) {
  let total = 0;
  for (const byte of bytes) {
    let v = byte;
    while (v) { v &= v - 1; total++; }
  }
  return total;
}

export function toBase64(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s);
}

export function fromBase64(text) {
  if (!text) return createBits(0);
  const s = atob(text);
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

// Derived completion for a pattern block: every ladder step of every problem under it is done.
// `ladders` is [{ problem, steps: [order...] }] for the problems that use the pattern.
export function blockComplete(bytes, ladders) {
  if (!ladders.length) return false;
  return ladders.every(l => l.steps.every(order => getBit(bytes, bitIndex(l.problem, order))));
}
