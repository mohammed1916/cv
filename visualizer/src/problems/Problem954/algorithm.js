export function parseInput(text) {
  const arr = JSON.parse(text)
  if (!Array.isArray(arr) || arr.length < 2 || arr.length > 30 || arr.length % 2 || arr.some(v => !Number.isInteger(v) || v < -1000 || v > 1000))
    throw new Error('Enter a JSON array of an even number (2 to 30) of integers between -1000 and 1000 (visualization cap).')
  return arr
}

export function buildTrace(arr) {
  const cnt = new Map()
  for (const v of arr) cnt.set(v, (cnt.get(v) || 0) + 1)
  const keys = [...cnt.keys()].sort((a, b) => Math.abs(a) - Math.abs(b) || a - b)
  const counts = () => keys.map(k => cnt.get(k))
  const get = k => cnt.get(k) ?? 0
  const frames = [{ phase: 'start', activeLine: L('count how many times'), pythonLine: 4, keys, counts: counts(), index: -1, why: 'We pair values from the smallest absolute value upward and repeat until every value is paired or one fails. The loop stops at the first value that lacks its double, or when all values are paired.', message: 'Count each value. Small absolute values must pair with their doubles first, because nothing smaller can pair with them.' }]
  let result = true
  if (get(0) % 2) {
    frames.push({ phase: 'fail', activeLine: L('if the count of 0 is odd'), pythonLine: 6, keys, counts: counts(), index: keys.indexOf(0), why: `Zero can only pair with another zero, so the count ${get(0)} must be even. It is odd, so no pairing exists and the answer is false.`, message: `There are ${get(0)} zeros: zero pairs only with itself, so an odd count cannot be paired.` })
    result = false
  } else {
    for (let i = 0; i < keys.length; i++) {
      const x = keys[i]
      if (x === 0) {
        frames.push({ phase: 'skip', activeLine: L('if x is 0'), pythonLine: 9, keys, counts: counts(), index: i, why: 'Zero was already checked for parity, so it needs no pairing here. This step skips it and moves to the next value.', message: 'Zeros were already checked to be even: skip.' })
        continue
      }
      const need = get(2 * x)
      if (get(x) > need) {
        frames.push({ phase: 'fail', activeLine: L('if count of x is more'), keys, counts: counts(), index: i, pythonLine: 11, why: `The loop stops here because ${x} needs ${get(x)} partners of ${2 * x}, and only ${need} are left, so the pairing is impossible.`, compare: { left: { label: `Copies of ${x}`, value: get(x) }, right: { label: `Copies of ${2 * x}`, value: need }, op: '>', verdict: 'Too few doubles, so the answer is false.' }, message: `${get(x)} copies of ${x} need ${get(x)} copies of ${2 * x}, but only ${need} remain: impossible.` })
        result = false
        break
      }
      cnt.set(2 * x, need - get(x))
      frames.push({ phase: 'pair', activeLine: L('subtract count of x'), pythonLine: 12, keys, counts: counts(), index: i, target: keys.indexOf(2 * x),
        why: `Each copy of ${x} needs one copy of ${2 * x}. The loop subtracts ${get(x)} from the doubles, leaving ${need - get(x)} copies of ${2 * x} for its own double.`, compare: { left: { label: `Copies of ${x}`, value: get(x) }, right: { label: `Copies of ${2 * x}`, value: need }, op: '<=', verdict: 'Enough doubles, so the pair is consumed.' },
        message: `Pair all copies of ${x} with copies of ${2 * x}: ${2 * x} has ${need - get(x)} left over for its own double.` })
    }
  }
  frames.push({ phase: 'done', activeLine: result ? L('return true') : L('if count of x is more'), pythonLine: result ? 13 : 11, keys, counts: counts(), index: -1, why: result ? 'The loop stops here because every value has been paired with its double. The answer is true.' : 'The loop stops here because a value lacks enough doubles. The answer is false.', message: result ? 'Every value found its double: true.' : 'Some value could not be paired: false.' })
  return { input: [...arr], result, frames }
}

export const code = `canReorderDoubled(arr) decides if arr can be split into pairs (x, 2x)
  count how many times each value appears
  if the count of 0 is odd, then return false
  for each value x in order of absolute value, smallest first
    if x is 0, then skip it
    if count of x is more than count of 2x, then return false
    subtract count of x from count of 2x
  return true`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import Counter

def can_reorder_doubled(arr):
    cnt = Counter(arr)
    if cnt[0] % 2:
        return False
    for x in sorted(cnt, key=abs):
        if x == 0:
            continue
        if cnt[x] > cnt[2 * x]:
            return False
        cnt[2 * x] -= cnt[x]
    return True`
