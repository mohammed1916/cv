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
