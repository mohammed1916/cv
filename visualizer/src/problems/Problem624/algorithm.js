export function parseInput(text) {
  const arrays = JSON.parse(text)
  if (!Array.isArray(arrays) || arrays.length < 2 || arrays.length > 1000) throw new Error('Enter a JSON array of 2–1,000 arrays.')
  if (arrays.some(a => !Array.isArray(a) || a.length < 1 || a.length > 500 || a.some(v => !Number.isInteger(v) || Math.abs(v) > 10000))) throw new Error('Each array needs 1–500 integers with |v| ≤ 10,000.')
  return arrays
}

// Pick one value from an earlier array and one from the current array; keep the best pair.
export function buildTrace(arrays) {
  let lo = Math.min(...arrays[0]), hi = Math.max(...arrays[0])
  let best = -Infinity
  const frames = [{ phase: 'start', array: 0, lo, hi, best: null, pair: null, activeLine: L('take the smallest'), pythonLine: 2, message: `Track the smallest (${lo}) and largest (${hi}) from array 0.`, why: `Array 0 is the only earlier data at the start, so its smallest (${lo}) and largest (${hi}) are the only earlier values a later array needs to be compared with.` }]
  for (let i = 1; i < arrays.length; i++) {
    const a = arrays[i]
    const amin = Math.min(...a), amax = Math.max(...a)
    const candidates = [Math.abs(amax - lo), Math.abs(hi - amin)]
    const value = Math.max(...candidates)
    const pair = candidates[0] >= candidates[1] ? [lo, amax] : [hi, amin]
    if (value > best) best = value
    frames.push({ phase: 'compare', array: i, lo, hi, amin, amax, best, pair, candidate: value, activeLine: L('best = the largest of'), pythonLine: 5, message: `Array ${i}: best distance against earlier values is ${value}.`,
      why: `Array ${i} ranges from ${amin} to ${amax}. The farthest earlier value is either the earlier smallest ${lo} paired with ${amax}, or the earlier largest ${hi} paired with ${amin}, so only these two gaps are checked.`,
      compare: { left: { label: 'gap lo to max', value: candidates[0] }, right: { label: 'gap hi to min', value: candidates[1] }, op: '>=', verdict: candidates[0] >= candidates[1] ? `The first pair wins, so the best stays at least ${value}.` : `The second pair wins, so the best stays at least ${value}.` } })
    lo = Math.min(lo, amin); hi = Math.max(hi, amax)
    frames.push({ phase: 'update', array: i, lo, hi, amin, amax, best, pair: null, activeLine: L('lo = the smaller of'), pythonLine: 6, message: `Update the earlier range to [${lo}, ${hi}].`,
      why: `Array ${i} is now part of the earlier values, so the range grows to cover it: lo becomes the smaller of the old lo and ${amin}, and hi the larger of the old hi and ${amax}.` })
  }
  frames.push({ phase: 'done', array: arrays.length - 1, lo, hi, best, result: best, pair: null, activeLine: L('return best'), pythonLine: 7, message: `Maximum distance: ${best}.`,
    why: `The loop stops here because every later array has been compared. The best distance seen across all pairs is ${best}.` })
  return { input: arrays, result: best, frames }
}

export const code = `take the smallest and largest values of the first array as lo and hi
set best to 0
for each later array a:
  best = the largest of best, the absolute gap between lo and the largest of a, and the absolute gap between hi and the smallest of a
  lo = the smaller of lo and the smallest of a, and hi = the larger of hi and the largest of a
return best`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def max_distance(arrays):
    lo, hi = min(arrays[0]), max(arrays[0])
    best = 0
    for a in arrays[1:]:
        best = max(best, abs(max(a) - lo), abs(hi - min(a)))
        lo, hi = min(lo, min(a)), max(hi, max(a))
    return best`
