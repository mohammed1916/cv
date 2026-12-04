// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching examples for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  single: [5],
  equal: [2, 2, 2],
  tied: [1, 3, 1, 3],
  descending: [4, 3, 2, 1],
  ascending: [1, 3],
  mixed: [-3, 0, 1, -2, 4],
}

// Brute force over every subarray. Used only to state the answer in a narration and to check the trace in tests.
export function bruteRangeSum(nums) {
  let total = 0
  for (let start = 0; start < nums.length; start++) {
    let low = nums[start]
    let high = nums[start]
    for (let end = start; end < nums.length; end++) {
      low = Math.min(low, nums[end])
      high = Math.max(high, nums[end])
      total += high - low
    }
  }
  return total
}

// Which authored example each edge-case scene teaches, and the sentences that explain it.
const EDGE = {
  'edge-single-element': { example: 'single', text: 'A single value is its own only subarray. Its maximum and minimum are the same number, so its range is zero.' },
  'edge-equal-values': { example: 'equal', text: 'When every value is equal, each subarray has the same maximum and minimum. Every range is zero, so the whole sum is zero.' },
  'edge-tied-extremes': { example: 'tied', text: 'When the largest value appears twice, each occurrence must count only for the subarrays it is responsible for. Counting it twice would overstate the sum.' },
  'edge-strictly-descending': { example: 'descending', text: 'In a strictly descending array, every value is the maximum of subarrays that start at it, and the minimum of subarrays that end at it. The stacks handle this steady pattern one push at a time.' },
  'edge-strictly-ascending': { example: 'ascending', text: 'In a strictly ascending array the roles flip: the last value is the maximum of every subarray that reaches it. Two values make the pattern easy to check by hand.' },
  'edge-mixed-signs': { example: 'mixed', text: 'Negative values can be the minimum even when they are small in magnitude. The formula only compares values, so the sign does not change the method.' },
  'edge-zero-and-negative': { example: 'mixed', text: 'Zero is an ordinary value here: it can be a maximum, a minimum, or neither. Negative values need no special handling because the range is a difference.' },
  'edge-input-bounds': { text: 'The visualizer accepts 1 to 30 integers, each between -1000 and 1000. Input outside these limits is rejected before any step runs, so the trace never starts.' },
}

const TEXT = {
  'input-output': 'The input is an array of integers. The output is one number: the sum of max minus min over every contiguous subarray.',
  'expected-answer': 'The answer adds one range for every subarray. Each range is the largest value in that subarray minus the smallest.',
  'span-rule': 'A contiguous subarray is a run of neighbours with no gaps. For each one, its range is its maximum minus its minimum, and the answer adds all of these ranges.',
  'contribution-view': 'Adding ranges one subarray at a time is slow. Instead, each value can be counted as a maximum for some subarrays and as a minimum for others.',
  'span-boundaries': 'A value is the maximum of every subarray that stays between its nearest larger neighbours on each side. The number of such subarrays is a product of two gaps.',
  'max-and-min-passes': 'The same boundary idea works for minima if the comparisons are flipped. Adding the maxima and subtracting the minima gives the answer.',
  'check-every-subarray': 'Checking every subarray is correct but slow. With n values there are about n squared over two subarrays, and each needs a scan.',
  'running-max-min': 'Fixing a start and extending the end lets you track the running maximum and minimum. This is still quadratic because every start is tried.',
  'monotonic-stacks': 'A stack that keeps values in order finds each value’s nearest larger and smaller neighbours in one pass. That gives the boundaries needed for the counts.',
  'chosen-strategy': 'Use two monotonic-stack passes, one for maxima and one for minima. Each pass finds the boundaries of every value, so the whole method is linear.',
}

const IMPLEMENTATION = {
  'max-pass': { phase: 'max', title: 'Sum of maxima' },
  'min-pass': { phase: 'min', title: 'Sum of minima' },
  'result': { phase: 'done', title: 'Return the difference' },
}

// One beat per frame for the implementation scenes; a text or edge-example beat otherwise.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id]
  if (implementation) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === implementation.phase || frame.kind === implementation.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: `${scene.title}: no trace frame runs for this input.` }]
  }
  if (scene.id === 'input-output' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input, the array has ${run.input.nums.length} values.` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For the current input, the answer is ${run.result}.` }]
  }
  const edge = EDGE[scene.id]
  if (edge) {
    if (!edge.example) return [{ title: scene.title, narration: edge.text }]
    const nums = edgeExamples[edge.example]
    return [{ title: scene.title, narration: `${edge.text} For ${JSON.stringify(nums)}, the sum of ranges is ${bruteRangeSum(nums)}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
