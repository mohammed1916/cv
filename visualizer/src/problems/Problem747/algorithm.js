export function parseInput(text) {
  const nums = JSON.parse(text)
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 50 || nums.some(v => !Number.isInteger(v) || v < 0 || v > 100)) throw new Error('Enter 1–50 integers from 0 to 100.')
  return nums
}

const JS_LINES = [
  'function dominantIndex(nums) {',
  '  let best = -1, first = -Infinity, second = -Infinity // best index, largest and second largest values',
  '  for (let i = 0; i < nums.length; i++) {',
  '    if (nums[i] > first) { second = first; first = nums[i]; best = i } // a new largest value',
  '    else if (nums[i] > second) second = nums[i] // a new second-largest value',
  '  }',
  '  return first >= 2 * second ? best : -1 // the largest must be at least twice every other value',
  '}',
]
const PY_LINES = [
  'def dominant_index(nums):',
  '    best, first, second = -1, float(\'-inf\'), float(\'-inf\')',
  '    for i, value in enumerate(nums):',
  '        if value > first:',
  '            second, first, best = first, value, i',
  '        elif value > second:',
  '            second = value',
  '    return best if first >= 2 * second else -1',
]
const L = s => JS_LINES.findIndex(t => t.includes(s)) + 1
const P = s => PY_LINES.findIndex(t => t.includes(s)) + 1

export const code = JS_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n')

// One pass keeps the largest value (with its index) and the second largest. The largest wins only if it is at least twice the second.
export function buildTrace(nums) {
  let best = -1, first = -Infinity, second = -Infinity
  const frames = [{ phase: 'start', i: -1, best, first: null, second: null, activeLine: L('let best = -1'), pythonLine: P('best, first, second'),
    why: 'We do this step and repeat it for every value: keep the largest value and the second largest in one pass, then test whether the largest is at least twice the second. Nothing has been read yet, so both top values are empty.',
    message: 'No values seen yet.' }]
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    if (x > first) {
      const oldFirst = first
      second = first; first = x; best = i
      frames.push({ phase: 'new-max', i, best, first, second: Number.isFinite(second) ? second : null, activeLine: L('a new largest value'), pythonLine: P('second, first, best'),
        compare: { left: { label: `nums[${i}]`, value: x }, right: { label: 'largest so far', value: Number.isFinite(oldFirst) ? oldFirst : 'none' }, op: '>', verdict: 'Larger, so it becomes the largest and the old largest drops to second place.' },
        why: `nums[${i}] = ${x} is larger than the largest so far${Number.isFinite(oldFirst) ? ` (${oldFirst})` : ''}. The old largest becomes the second largest, and the index of the largest moves to ${i}.`,
        message: `${x} is the new largest (index ${i}); the old largest drops to second place.` })
    } else if (x > second) {
      const oldSecond = second
      second = x
      frames.push({ phase: 'new-second', i, best, first, second, activeLine: L('a new second-largest value'), pythonLine: P('second = value'),
        compare: { left: { label: `nums[${i}]`, value: x }, right: { label: 'second so far', value: Number.isFinite(oldSecond) ? oldSecond : 'none' }, op: '>', verdict: 'Between the top two, so it becomes the second largest.' },
        why: `nums[${i}] = ${x} is below the largest (${first}) but above the second largest, so it becomes the second largest. The largest does not change.`,
        message: `${x} is the new second largest.` })
    } else {
      frames.push({ phase: 'skip', i, best, first, second, activeLine: L('else if (nums[i] > second)'), pythonLine: P('elif value > second'),
        compare: { left: { label: `nums[${i}]`, value: x }, right: { label: 'second largest', value: second }, op: '<=', verdict: 'Not above the second largest, so the top two stay the same.' },
        why: `nums[${i}] = ${x} is not above the second largest (${second}), so it cannot change the top two. This value is skipped.`,
        message: `${x} is not above the top two; nothing changes.` })
    }
  }
  const ok = first >= 2 * second
  const result = ok ? best : -1
  frames.push({ phase: 'done', i: nums.length - 1, best, first, second, result, activeLine: L('return first >= 2'), pythonLine: P('return best if'),
    compare: { left: { label: 'largest', value: first }, right: { label: 'twice second', value: Number.isFinite(second) ? 2 * second : 'none' }, op: ok ? '>=' : '<', verdict: ok ? 'At least twice, so the largest index is the answer.' : 'Less than twice, so there is no dominant value and the answer is -1.' },
    why: `The loop stops here because every value has been read, so the top two are final. The largest, ${first}, is compared with twice the second, ${Number.isFinite(second) ? 2 * second : 'none'}. ${ok ? `It passes, so the answer is index ${best}.` : 'It fails, so the answer backtracks to -1.'}`,
    message: ok ? `${first} is at least twice ${second}: index ${best}.` : `${first} is not at least twice ${second}: -1.` })
  return { input: nums, result, frames }
}
