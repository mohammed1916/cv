// Shared digit DP. A digit DP counts integers in [0, bound] whose decimal (or base-b) digits
// satisfy a rule that can be tracked with a small state. Leading zeros are not part of a number:
// the state only starts when the first non-zero digit appears.
//
//   step(state, digit)  -> next state, or null if the digit is not allowed
//   accept(state, started) -> true if the finished digit string counts
//
// Returns the count as a BigInt, so results stay exact for long bounds.

export function digitsOf(value, base = 10) {
  // value: number, bigint or decimal string. Returns most-significant-first digits in `base`.
  let n = BigInt(value);
  if (n === 0n) return [0];
  const out = [];
  const b = BigInt(base);
  while (n > 0n) { out.push(Number(n % b)); n /= b; }
  return out.reverse();
}

export function countUpTo(bound, { base = 10, init, step, accept }) {
  const L = bound.length;
  const memo = new Map();
  const go = (pos, tight, started, state) => {
    if (pos === L) return accept(state, started) ? 1n : 0n;
    const key = `${pos}|${tight ? 1 : 0}|${started ? 1 : 0}|${state}`;
    if (memo.has(key)) return memo.get(key);
    const limit = tight ? bound[pos] : base - 1;
    let total = 0n;
    for (let d = 0; d <= limit; d++) {
      const nextTight = tight && d === limit;
      if (!started && d === 0) { total += go(pos + 1, nextTight, false, init); continue; }
      const next = step(started ? state : init, d);
      if (next === null) continue;
      total += go(pos + 1, nextTight, true, next);
    }
    memo.set(key, total);
    return total;
  };
  return go(0, true, false, init);
}

// Forward digit DP with a visible state table. At each digit position it keeps, for every state, how many
// prefixes reach it, so the trace can show the table. Not-started prefixes (leading zeros) use the key NS.
// spec: { base, init, step(key, digit) -> key | null, accept(key) -> bool, weight?(key) -> BigInt }
// Returns { result: BigInt, frames } where each frame is { phase: 'digit', index, digit, tight, states }.
export const NS = '·';
export function digitForward(bound, spec) {
  const base = spec.base ?? 10;
  const advance = (key, d) => (key === NS ? (d === 0 ? NS : spec.step(spec.init, d)) : spec.step(key, d));
  const weight = key => (spec.accept(key) ? (spec.weight ? spec.weight(key) : 1n) : 0n);
  const frames = [];
  // Free prefixes are those already strictly below the bound. At the start there are none; the empty prefix
  // is the tight one, so it is tracked separately below.
  let free = new Map();
  let tightKey = NS;
  let tightAlive = true;
  bound.forEach((limit, index) => {
    const next = new Map();
    const add = (key, count) => next.set(key, (next.get(key) ?? 0n) + count);
    for (const [key, count] of free) {
      for (let d = 0; d < base; d++) { const nk = advance(key, d); if (nk !== null) add(nk, count); }
    }
    if (tightAlive) {
      for (let d = 0; d < limit; d++) { const nk = advance(tightKey, d); if (nk !== null) add(nk, 1n); }
      const nk = advance(tightKey, limit);
      if (nk === null) tightAlive = false; else tightKey = nk;
    }
    free = next;
    frames.push({ phase: 'digit', index, digit: limit, tight: tightAlive ? tightKey : null, states: [...free].map(([key, count]) => ({ key, count })) });
  });
  // The all-zero string is the not-started state. It counts only when the spec says zero is a valid value,
  // such as a prefix p = 0 in 2999.
  const zeroWeight = spec.zeroCounts ? 1n : 0n;
  let result = 0n;
  for (const [key, count] of free) result += (key === NS ? zeroWeight : weight(key)) * count;
  if (tightAlive) result += (tightKey === NS ? zeroWeight : weight(tightKey));
  return { result, frames };
}

// Stages shared by every digit-DP alternate: set up, one stage per digit, then the total.
export const DIGIT_PHASES = [
  { id: 'start', label: 'Set up', description: 'Start with one empty prefix in the not-started state; leading zeros do not change the state.' },
  { id: 'digit', label: 'Read a digit', description: 'Extend every live state with each allowed digit, and branch off the tight prefix with smaller digits.' },
  { id: 'done', label: 'Total', description: 'Add the states that satisfy the rule.' },
];

// parts: [{ label, bound: digit array, spec, sign }]. A range is a difference of two bounded counts.
// mod (optional) reduces the final total. Returns { result: BigInt, frames } with one frame per digit.
export function digitTrace(parts, { mod } = {}) {
  const frames = [{ phase: 'start', message: 'Set up the state table with one empty prefix.' }];
  let total = 0n;
  for (const part of parts) {
    const run = digitForward(part.bound, part.spec);
    run.frames.forEach(f => frames.push({ ...f, part: part.label, message: `${part.label}: digit ${f.index + 1} of ${part.bound.length}, ${f.states.length} live state${f.states.length === 1 ? '' : 's'}.` }));
    total += BigInt(part.sign ?? 1) * run.result;
  }
  const result = mod ? ((total % mod) + mod) % mod : total;
  frames.push({ phase: 'done', result, message: `Total ${result}.` });
  return { result, frames };
}
