// Own two-pointer walkthrough. The sample values are invented for this visualization.
const CODE_TEXT = `function bestPairBelow(values, limit) {
  const sorted = [...values].sort((a, b) => a - b)
  let left = 0
  let right = sorted.length - 1
  let best = -1
  while (left < right) {
    const total = sorted[left] + sorted[right]
    if (total < limit) {
      best = Math.max(best, total)
      left++
    } else {
      right--
    }
  }
  return best
}`

export const python = `def best_pair_below(values, limit):
    values = sorted(values)
    left, right = 0, len(values) - 1
    best = -1
    while left < right:
        total = values[left] + values[right]
        if total < limit:
            best = max(best, total)
            left += 1
        else:
            right -= 1
    return best`

const PY = python.split('\n')
export const code = CODE_TEXT.split('\n').map((text, index) => ({ line: index + 1, text }))

const STEP = {
  start: ['let left = 0', 'left, right ='],
  total: ['const total = sorted', 'total = values'],
  best: ['best = Math.max', 'best = max'],
  shrink: ['right--', 'right -= 1'],
  done: ['return best', 'return best'],
}
function lineOf(lines, key) {
  const index = lines.findIndex(line => line.includes(key))
  if (index < 0) throw new Error(`Missing line: ${key}`)
  return index + 1
}
const frame = (phase, step, message, snapshot, explain = {}) => ({
  phase,
  activeLine: lineOf(CODE_TEXT.split('\n'), STEP[step][0]),
  pythonLine: lineOf(PY, STEP[step][1]),
  message,
  snapshot,
  ...explain,
})

export const phases = [
  { id: 'start', label: 'Start', description: 'Sort the values and place pointers at both ends.' },
  { id: 'inspect', label: 'Inspect', description: 'Add the two pointed values and compare with the limit.' },
  { id: 'update', label: 'Record', description: 'A valid sum below the limit becomes the best so far.' },
  { id: 'done', label: 'Result', description: 'Return the best valid sum, or -1 if none exists.' },
]

export const inputLabel = 'JSON with values and limit, e.g. {"values":[4,1,9,6,3],"limit":10}'
export const complexity = 'O(n log n) time for the sort and O(n) for the scan. The visualizer accepts up to 12 values.'
export const examples = [
  { label: 'Sample', input: '{"values":[4,1,9,6,3],"limit":10}' },
  { label: 'Only one value', input: '{"values":[5],"limit":20}' },
  { label: 'Nothing fits', input: '{"values":[30,40,50],"limit":20}' },
  { label: 'Equal values pair up', input: '{"values":[5,5],"limit":11}' },
  { label: 'Sum equal to the limit is rejected', input: '{"values":[1000,1000],"limit":2000}' },
  { label: 'Largest valid sum just below 2000', input: '{"values":[1000,999,1],"limit":2000}' },
  { label: 'Long run: 12 values', input: '{"values":[147,577,956,128,15,598,735,628,433,933,764,465],"limit":700}' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Array.isArray(input.values) || !Number.isInteger(input.limit)) throw new Error('Use {"values":[...],"limit":n}.')
  if (input.values.length < 1 || input.values.length > 12) throw new Error('Use 1 to 12 values for the visualization.')
  for (const value of input.values) {
    if (!Number.isInteger(value) || value < 1 || value > 1000) throw new Error('Each value must be an integer from 1 to 1000.')
  }
  if (input.limit < 2 || input.limit > 2000) throw new Error('limit must be an integer from 2 to 2000.')
  return { values: [...input.values], limit: input.limit }
}

export function buildTrace(input) {
  const { values, limit } = input
  const sorted = [...values].sort((a, b) => a - b)
  let left = 0
  let right = sorted.length - 1
  let best = -1
  const snap = extra => ({ sorted: [...sorted], left, right, best, limit, ...extra })
  const frames = [frame('start', 'start', `Sorted order: ${sorted.join(', ')}. Pointers start at both ends.`, snap(), {
    why: `We do this step and repeat it until the two pointers meet, checking one pair each time. The pointers start at the smallest value (${sorted[0]}) and the largest (${sorted[sorted.length - 1]}), so the scan covers every candidate pair.`,
  })]
  while (left < right) {
    const total = sorted[left] + sorted[right]
    const compare = { left: { label: 'Pair sum', value: total }, right: { label: 'Limit', value: limit }, op: total < limit ? '<' : '>=', verdict: total < limit ? 'Below the limit, so it can be recorded.' : 'Not below the limit, so it cannot be used.' }
    frames.push(frame('inspect', 'total', `${sorted[left]} + ${sorted[right]} = ${total}; the limit is ${limit}.`, snap({ total }), {
      why: `The left pointer holds ${sorted[left]} and the right pointer holds ${sorted[right]}, so their sum is ${total}. This sum is compared with the limit ${limit} before anything moves.`,
      compare,
    }))
    if (total < limit) {
      best = Math.max(best, total)
      left += 1
      frames.push(frame('update', 'best', `${total} is below ${limit}, so it is the best valid sum so far. Move left inward.`, snap({ total }), {
        why: `${total} is below ${limit}, so it is a valid pair. The best becomes ${best}. Moving the left pointer up to ${sorted[left]} may give a larger valid sum, so we try that.`,
        compare,
      }))
    } else {
      right -= 1
      frames.push(frame('inspect', 'shrink', `${total} is not below ${limit}. Move right inward to reduce the sum.`, snap({ total }), {
        why: `${total} is too large for the limit ${limit}. Raising the left pointer would only increase the sum, so the right pointer moves down to ${sorted[right]} to lower it.`,
        compare,
      }))
    }
  }
  const result = best
  frames.push(frame('done', 'done', result === -1 ? 'No pair is strictly below the limit, so return -1.' : `Return ${result}.`, snap({ result }), {
    why: `The loop stops here because the pointers met (left ${left}, right ${right}). Every pair was either recorded or ruled out, so the best valid sum is ${result === -1 ? 'none, and the answer is -1' : result}.`,
  }))
  return { input, result, frames }
}
