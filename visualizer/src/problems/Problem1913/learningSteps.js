// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  fourValues: [7, 2, 5, 1],
  repeatedMax: [3, 9, 9, 1, 6],
  repeatedMin: [4, 2, 2, 8, 5],
  allEqual: [5, 5, 5, 5, 5],
  unsortedLeading: [9, 1, 8, 2, 7, 3],
  largeValues: [10000, 1, 10000, 1],
}

const list = nums => `[${nums.join(',')}]`
const solve = nums => buildTrace({ nums }).result

// Each edge-case scene names the example it uses. The short-input scene names no example: the parser rejects it.
const EDGE = {
  'edge-four-values': { example: 'fourValues', text: nums => `With exactly four values, the largest pair must take the top two values and the smallest pair must take the bottom two. No value is left over. For ${list(nums)} the answer is ${solve(nums)}.` },
  'edge-repeated-max': { example: 'repeatedMax', text: nums => `Two copies of the largest value sit at two different positions, so both can form the largest pair. The product of a value with itself is allowed here. For ${list(nums)} the answer is ${solve(nums)}.` },
  'edge-repeated-min': { example: 'repeatedMin', text: nums => `Two copies of the smallest value can form the smallest pair, because they occupy two different positions. Their product is the smallest available. For ${list(nums)} the answer is ${solve(nums)}.` },
  'edge-all-equal': { example: 'allEqual', text: nums => `When every value is equal, both products are the same, so the difference is zero. Any four positions give that result. For ${list(nums)} the answer is ${solve(nums)}.` },
  'edge-unsorted': { example: 'unsortedLeading', text: nums => `The largest values can sit anywhere in the input, so the first step is always sorting. Sorting finds them wherever they are. For ${list(nums)} the answer is ${solve(nums)}.` },
  'edge-large-product': { example: 'largeValues', text: nums => `The largest product is 10000 times 10000, which is 100000000. That is far below the safe integer limit, so ordinary numbers stay exact. For ${list(nums)} the answer is ${solve(nums)}.` },
  'edge-disjoint': { example: 'fourValues', text: nums => `A position can belong to only one pair. In ${list(nums)} the pair 7 and 5 uses two positions, and the pair 2 and 1 uses the other two. The answer is ${solve(nums)}.` },
}

const TEXT = {
  'input-output': 'The input is an array of at least four integers, each from 1 to 10000. The output is one number: the largest product difference over four distinct positions.',
  'expected-answer': 'The answer is the largest product minus the smallest product. Each product is a pair of values taken from four different positions.',
  'edge-short-input': 'Two pairs need four positions, so an array with fewer than four values has no answer. The visualizer rejects [1,2,3] before any step runs, so no trace is built.',
  'extremes-at-ends': 'Sorting places the smallest values at the front and the largest at the back. The largest product therefore comes from the last two positions. The smallest product comes from the first two positions.',
  'product-pairs': 'Each product is a pair of values. To make the first product as large as possible, both factors should be as large as possible. To make the second product as small as possible, both factors should be as small as possible.',
  'disjoint-positions': 'Two pairs need four different positions, so one value cannot be used twice. Repeated values are fine because each copy has its own position. For arrays of four or more values, the top two and bottom two positions never overlap.',
  'try-all-pairs': 'Checking every choice of four distinct positions and every split into two pairs is correct. It is slow for long arrays, so it serves only as a reference for small inputs.',
  'one-scan': 'Scan once, keeping the two largest and two smallest values seen so far. The answer is the largest product minus the smallest product. This uses constant extra space.',
  'sort-and-read': 'Sort the array, then read the two largest values from the end and the two smallest from the front. Sorting costs n log n time, which is more than one scan. The visualizer uses it because each step is easy to see.',
  'chosen-strategy': 'This visualization sorts the values, reads the ends, and subtracts. The one-scan method gives the same answer in O(n) time, and the sorted view makes the reasoning visible.',
}

const PHASE_SCENES = ['sort', 'largest', 'smallest', 'done']

// Narration for one implementation frame, built from the frame's own values.
function implementationNarration(frame) {
  const { sorted, big, small, result } = frame
  const n = sorted.length
  if (frame.phase === 'sort') return `Sort the ${n} values from smallest to largest. The sorted order is ${list(sorted)}. Now the two largest values sit at the end and the two smallest sit at the front.`
  if (frame.phase === 'largest') return `The last two sorted values are ${sorted[n - 2]} and ${sorted[n - 1]}. Their product, ${big}, is the largest first product. Both values come from the end of the sorted order.`
  if (frame.phase === 'smallest') return `The first two sorted values are ${sorted[0]} and ${sorted[1]}. Their product, ${small}, is the smallest second product. These positions do not overlap with the largest pair when there are four or more values.`
  return `Subtract the smallest product from the largest: ${big} - ${small} = ${result}. That difference is the answer for this input.`
}

// One beat per frame for the implementation scenes; a narrated beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES.includes(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(frame => ({ title: scene.title, narration: implementationNarration(frame), step: frame }))
  }
  if (EDGE[scene.id]) {
    const { example, text } = EDGE[scene.id]
    const nums = edgeExamples[example]
    return [{ title: scene.title, narration: text(nums), nums }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For this run the answer is ${run.result}. ${TEXT[scene.id]}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
