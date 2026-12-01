const BEYOND = 2147483647 // what the reader returns past the end of the array

export function parseInput(text) {
  const spec = JSON.parse(text)
  if (!Array.isArray(spec.arr) || spec.arr.length < 1 || spec.arr.length > 30) throw new Error('Use 1 to 30 sorted numbers.')
  if (spec.arr.some((v, i) => !Number.isInteger(v) || Math.abs(v) > 1000 || (i > 0 && v <= spec.arr[i - 1]))) {
    throw new Error('Numbers must be distinct, strictly increasing integers from -1000 to 1000.')
  }
  if (!Number.isInteger(spec.target) || Math.abs(spec.target) > 1000) throw new Error('target must be an integer from -1000 to 1000.')
  return spec
}

export const code = `function search(reader, target) {
  let left = 0
  let right = 1
  while (reader(right) < target) {
    left = right
    right *= 2
  }
  let lo = left
  let hi = right
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    const value = reader(mid)
    if (value === target) return mid
    if (value < target) lo = mid + 1
    else hi = mid - 1
  }
  return -1
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export function buildTrace(spec) {
  const { arr, target } = spec
  const reads = []
  let left = 0, right = 1
  const frames = [{ phase: 'start', activeLine: L('let left = 0'), pythonLine: 7, probe: null, value: null, left, right, reads: [], result: null,
    why: `We probe and repeat until a probe reaches ${target} or more, then binary search the range those probes bound. The size is unknown, so we start by reading index 1.`,
    compare: null,
    message: `The size is unknown, so probe index 1 and keep doubling until the value reaches ${target}.` }]
  // `explain` receives the value read and the index, and returns the frame's reason and comparison.
  const read = (index, phase, line, explain) => {
    const value = index < arr.length ? arr[index] : BEYOND
    reads.push(index)
    const shown = value === BEYOND ? 'past the end (the reader returns 2147483647)' : value
    const { why, compare, verdict } = explain(value, index)
    frames.push({ phase, activeLine: line, pythonLine: phase === 'expand' ? 8 : 13, probe: index, value, left, right, reads: [...reads], result: null, why, compare,
      message: `Read index ${index}: ${shown}. ${verdict}` })
    return value
  }
  const expanding = (value, index) => {
    const below = value < target
    const verdict = below ? 'Still below the target, so double the probe.' : 'At or above the target: the answer lies left of this probe.'
    const why = below
      ? `Index ${index} reads ${value === BEYOND ? 'past the end' : value}, which is still below ${target}. The target can lie further right, so the next probe doubles to ${index * 2}.`
      : `The loop stops here because index ${index} reads ${value === BEYOND ? 'past the end' : value}, which is at or above ${target}. The target must lie between the last probe below it and this one.`
    return { why, verdict, compare: { left: { label: 'Value read', value: value === BEYOND ? 'past end' : value }, right: { label: 'Target', value: target }, op: below ? '<' : '>=', verdict: below ? 'Keep doubling.' : 'Stop doubling.' } }
  }
  while (read(right, 'expand', L('while (reader(right) < target)'), expanding) < target) {
    left = right
    right *= 2
  }
  let lo = left, hi = right
  let result = -1
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    left = lo
    right = hi
    const value = read(mid, 'search', L('const value = reader(mid)'), (v, index) => {
      const range = `Binary search range is [${lo}, ${hi}], so the midpoint is ${index}.`
      if (v === target) return { why: `${range} Index ${index} holds ${v}, the target. The loop stops here because the value matches.`, verdict: 'That is the target.',
        compare: { left: { label: 'Value at mid', value: v }, right: { label: 'Target', value: target }, op: '=', verdict: 'Found, so return the index.' } }
      if (v < target) return { why: `${range} Index ${index} holds ${v}, which is too small. The target can only be in the right half, so lo moves to ${index + 1}.`, verdict: 'Too small: search the right half.',
        compare: { left: { label: 'Value at mid', value: v }, right: { label: 'Target', value: target }, op: '<', verdict: 'Discard the left half.' } }
      return { why: `${range} Index ${index} holds ${v}, which is too large. The target can only be in the left half, so hi moves to ${index - 1}.`, verdict: 'Too large: search the left half.',
        compare: { left: { label: 'Value at mid', value: v }, right: { label: 'Target', value: target }, op: '>', verdict: 'Discard the right half.' } }
    })
    if (value === target) { result = mid; break }
    if (value < target) lo = mid + 1
    else hi = mid - 1
  }
  frames.push({ phase: 'done', activeLine: result === -1 ? L('return -1') : L('return mid'), pythonLine: result === -1 ? 20 : 15, probe: null, value: null, left: lo, right: hi, reads: [...reads], result,
    why: result === -1
      ? `The loop stops here because the range [${lo}, ${hi}] is empty, so ${target} is not in the array.`
      : `The loop stops here because index ${result} holds ${target}. The answer is ${result}.`,
    compare: null,
    message: result === -1 ? `${target} is not in the array.` : `${target} is at index ${result}.` })
  return { input: spec, arr, result, reads, frames }
}

export const python = `BEYOND = 2147483647

def search_unknown_size(arr, target):
    def get(index):
        return arr[index] if index < len(arr) else BEYOND

    left, right = 0, 1
    while get(right) < target:
        left = right
        right *= 2
    while left <= right:
        mid = (left + right) // 2
        value = get(mid)
        if value == target:
            return mid
        if value < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`
