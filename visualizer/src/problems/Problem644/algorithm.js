const ITERATIONS = 40

export function parseInput(text) {
  const spec = JSON.parse(text)
  if (!Array.isArray(spec.nums) || spec.nums.length < 1 || spec.nums.length > 30) throw new Error('Use 1 to 30 numbers.')
  if (spec.nums.some(v => !Number.isInteger(v) || Math.abs(v) > 1000)) throw new Error('Numbers are integers from -1000 to 1000.')
  if (!Number.isInteger(spec.k) || spec.k < 1 || spec.k > spec.nums.length) throw new Error('k must be from 1 to the number of values.')
  return spec
}

// Largest shifted window sum over windows of length at least k (feasible iff this is >= 0). Used for the comparison shown in a frame.
function bestShift(nums, k, average) {
  const prefix = [0]
  for (const v of nums) prefix.push(prefix.at(-1) + v - average)
  let lowest = Infinity, best = -Infinity
  for (let j = k; j < prefix.length; j++) {
    lowest = Math.min(lowest, prefix[j - k])
    best = Math.max(best, prefix[j] - lowest)
  }
  return best
}

// Is there a subarray of length at least k whose average is at least `average`?
// Subtract `average` from each value; then some prefix sum must exceed a prefix sum at least k steps earlier.
function feasible(nums, k, average) {
  const prefix = [0]
  for (const v of nums) prefix.push(prefix.at(-1) + v - average)
  let lowest = Infinity
  for (let j = k; j < prefix.length; j++) {
    lowest = Math.min(lowest, prefix[j - k])
    if (prefix[j] - lowest >= 0) return true
  }
  return false
}

export function buildTrace(spec) {
  const { nums, k } = spec
  let lo = Math.min(...nums), hi = Math.max(...nums)
  const frames = [{ phase: 'start', pythonLine: P('lo, hi = min'), activeLine: L('let lo = Math.min'), lo, hi, mid: null, feasible: null, iteration: 0, compare: null,
    why: `We do this step and repeat it until the 40 halvings have run. Here the answer is bracketed between the smallest value ${lo} and the largest ${hi}, so the first guess will be their midpoint.`, message: `The answer lies between the smallest value ${lo} and the largest ${hi}. Binary search on the average.` }]
  for (let iteration = 1; iteration <= ITERATIONS; iteration++) {
    const mid = (lo + hi) / 2
    const ok = feasible(nums, k, mid)
    if (ok) lo = mid
    else hi = mid
    const shift = Number(bestShift(nums, k, mid).toFixed(4))
    frames.push({
      phase: 'check', pythonLine: P(ok ? 'lo = mid' : 'hi = mid'), activeLine: L(ok ? 'if (feasible(nums, k, mid)) lo = mid' : 'else hi = mid'), lo, hi, mid, feasible: ok, iteration,
      compare: { left: { label: 'Best shifted sum', value: shift }, right: { label: 'Needed', value: 0 }, op: ok ? '≥' : '<', verdict: ok ? 'Non-negative, so the guess is reachable.' : 'Negative, so the guess is too high.' },
      why: ok
        ? `The guess ${mid.toFixed(4)} is reachable: the best window of length at least ${k} has shifted sum ${shift}, which is not negative. The answer is at least the guess, so lo moves up to ${lo.toFixed(4)}.`
        : `No window of length at least ${k} reaches ${mid.toFixed(4)}: the best shifted sum is ${shift}, which is negative. The answer is below the guess, so hi moves down to ${hi.toFixed(4)}.`,
      message: ok
        ? `An average of at least ${mid.toFixed(4)} is reachable with length ≥ ${k}, so the answer is at least that.`
        : `No subarray of length ≥ ${k} averages ${mid.toFixed(4)} or more, so the answer is lower.`,
    })
  }
  frames.push({ phase: 'done', pythonLine: P('return lo'), activeLine: L('return lo'), lo, hi, mid: null, feasible: null, iteration: ITERATIONS, compare: null,
    why: `The loop stops here because all ${ITERATIONS} halvings have run. The range has narrowed to about ${lo.toFixed(4)}, and lo is the highest reachable average.`, message: `Answer about ${lo.toFixed(4)}.` })
  return { input: spec, nums, result: lo, frames }
}

export const code = `function findMaxAverage(nums, k) {
  let lo = Math.min(...nums)
  let hi = Math.max(...nums)
  for (let iteration = 0; iteration < 40; iteration++) {
    const mid = (lo + hi) / 2
    if (feasible(nums, k, mid)) lo = mid
    else hi = mid
  }
  return lo
}

function feasible(nums, k, average) {
  const prefix = [0]
  for (const v of nums) prefix.push(prefix[prefix.length - 1] + v - average)
  let lowest = Infinity
  for (let j = k; j < prefix.length; j++) {
    lowest = Math.min(lowest, prefix[j - k])
    if (prefix[j] - lowest >= 0) return true
  }
  return false
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def find_max_average(nums, k):
    def feasible(average):
        prefix = [0]
        for v in nums:
            prefix.append(prefix[-1] + v - average)
        lowest = float('inf')
        for j in range(k, len(prefix)):
            lowest = min(lowest, prefix[j - k])
            if prefix[j] - lowest >= 0:
                return True
        return False

    lo, hi = min(nums), max(nums)
    for _ in range(40):
        mid = (lo + hi) / 2
        if feasible(mid):
            lo = mid
        else:
            hi = mid
    return lo`
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
