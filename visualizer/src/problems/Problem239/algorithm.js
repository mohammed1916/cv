// Monotonic deque: keep indices whose values decrease from front to back. The front is the window maximum.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty deque of indices and an empty result list.' },
  { id: 'pop_back', label: 'Drop smaller values', description: 'The new value is larger than the values at the back of the deque. Those indices can never be a window maximum again, so remove them.' },
  { id: 'push', label: 'Push index', description: 'Append the new index. Values in the deque still decrease from front to back.' },
  { id: 'pop_front', label: 'Expire front', description: 'The front index has slid out of the window, so remove it from the front.' },
  { id: 'record', label: 'Record maximum', description: 'The window has k values, so the front of the deque is its maximum.' },
  { id: 'done', label: 'Complete', description: 'Return one maximum for each full window.' },
]

// Input shape: {"nums": [...], "k": n}. Official constraints: 1 <= k <= nums.length, values in -10^4..10^4.
// Visual limit (not a solver limit): the drawing shows at most 20 entries, so longer arrays are refused.
export const VISUAL_MAX_LENGTH = 20

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"nums": [1, 3, -1], "k": 2}.')
  const { nums, k } = input
  if (!Array.isArray(nums) || nums.length < 1 || !nums.every(v => Number.isInteger(v) && Math.abs(v) <= 10000)) {
    throw new Error('nums must be a list of integers from -10000 to 10000.')
  }
  if (nums.length > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: nums can have at most ${VISUAL_MAX_LENGTH} entries here.`)
  if (!Number.isInteger(k) || k < 1 || k > nums.length) throw new Error('k must be an integer from 1 to the length of nums.')
  return { nums, k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const result = []
  const dq = []
  let left = 0
  const snap = (phase, activeLine, message, right, extra = {}) => frames.push({
    phase, activeLine, message, right, left, dq: [...dq], res: [...result], ...extra,
  })

  snap('init', 2, `Start with k=${k}. The deque holds indices, and its values decrease from front to back.`, -1, {
    why: `We do this step and repeat it until the right end of the array is reached. Here the deque is empty, and the first window needs ${k} values.`,
  })

  for (let right = 0; right < nums.length; right++) {
    while (dq.length > 0 && nums[dq[dq.length - 1]] < nums[right]) {
      const popped = dq.pop()
      snap('pop_back', 5, `nums[${popped}]=${nums[popped]} is smaller than nums[${right}]=${nums[right]}, so remove index ${popped}.`, right, {
        popped,
        why: `The back index ${popped} holds ${nums[popped]}, and the new value ${nums[right]} is larger. Index ${popped} can never be a window maximum again, so it leaves the back.`,
        compare: { left: { label: `nums[${popped}]`, value: nums[popped] }, right: { label: `nums[${right}]`, value: nums[right] }, op: '<', verdict: 'Smaller, so remove the back index.' },
      })
    }

    dq.push(right)
    snap('push', 6, `Push index ${right} (value ${nums[right]}). Deque: [${dq.map(i => `${i}:${nums[i]}`).join(', ')}].`, right, {
      pushed: right,
      why: `No remaining back value is smaller than ${nums[right]}, so index ${right} joins the back. The values still decrease from front to back.`,
    })

    if (dq[0] < left) {
      const expired = dq.shift()
      snap('pop_front', 7, `Index ${expired} is before the window start ${left}, so remove it from the front.`, right, {
        popped: expired,
        why: `The front index ${expired} is before the window start ${left}, so it has slid out. Its value is no longer in the window.`,
        compare: { left: { label: 'Front index', value: expired }, right: { label: 'Window start', value: left }, op: '<', verdict: 'Before the start, so it expires.' },
      })
    }

    if (right >= k - 1) {
      result.push(nums[dq[0]])
      snap('record', 9, `Window [${left}, ${right}] has maximum ${nums[dq[0]]} at index ${dq[0]}.`, right, {
        recorded: nums[dq[0]],
        why: `The window now has ${right - left + 1} values, which is k=${k}, so it is complete. The front index ${dq[0]} holds its maximum ${nums[dq[0]]}.`,
        compare: { left: { label: 'Values in window', value: right - left + 1 }, right: { label: 'Required k', value: k }, op: '>=', verdict: 'Full window, so record the front value.' },
      })
      left += 1
    }
  }

  snap('done', 11, `Done. ${result.length} window maxima: [${result.join(', ')}].`, nums.length - 1, {
    why: `The loop stops here because the right end has reached the last index ${nums.length - 1}. The ${result.length} recorded maxima are the answer.`,
  })
  return { input: { nums, k }, result: [...result], frames }
}

export const code = [
  'FUNCTION maxSlidingWindow(nums, k)',
  '  result ← empty list; deque ← empty list of indices; left ← 0',
  '  FOR right FROM 0 TO length(nums) − 1',
  '    WHILE deque is not empty AND nums[last(deque)] < nums[right]',
  '      REMOVE last(deque)',
  '    APPEND right TO deque',
  '    IF first(deque) < left THEN REMOVE first(deque)',
  '    IF right ≥ k − 1 THEN',
  '      APPEND nums[first(deque)] TO result',
  '      left ← left + 1',
  '  RETURN result',
]

export const python = `from collections import deque

def max_sliding_window(nums, k):
    result = []
    window = deque()  # indices; their values decrease from front to back
    left = 0
    for right in range(len(nums)):
        while window and nums[window[-1]] < nums[right]:
            window.pop()
        window.append(right)
        if window[0] < left:
            window.popleft()
        if right >= k - 1:
            result.append(nums[window[0]])
            left += 1
    return result`

// Pseudocode line -> Python line (the def line is line 3 of the Python text).
export const pythonLineMap = { 1: 3, 2: 4, 3: 7, 4: 8, 5: 9, 6: 10, 7: 11, 8: 13, 9: 14, 10: 15, 11: 16 }
