// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (not copied from any statement). Each one serves one or more edge-case scenes.
export const edgeExamples = {
  single: { nums: [6], k: 6 },
  kOne: { nums: [1, 2, 3], k: 1 },
  prime: { nums: [2, 2, 5], k: 5 },
  noPairs: { nums: [1, 1, 1], k: 7 },
  split: { nums: [2, 3], k: 6 },
  large: { nums: [6, 10, 15, 4], k: 30 },
}

// Every pair of positions (i < j) with its product and whether the product is divisible by k.
export function pairRows(nums, k) {
  const rows = []
  for (let j = 1; j < nums.length; j++) {
    for (let i = 0; i < j; i++) {
      const product = nums[i] * nums[j]
      rows.push({ i, j, product, ok: product % k === 0 })
    }
  }
  return rows
}

// Maps each scene that draws an edge case to its authored example.
export const edgeScenarios = {
  'edge-single-value': edgeExamples.single,
  'edge-k-one': edgeExamples.kOne,
  'edge-prime-k': edgeExamples.prime,
  'edge-repeated-values': edgeExamples.prime,
  'edge-no-pairs': edgeExamples.noPairs,
  'edge-split-factors': edgeExamples.split,
  'edge-large-k': edgeExamples.large,
  'edge-every-multiple': edgeExamples.single,
}

const FRAME_KINDS = {
  'trace-start': ['start'],
  'trace-pair': ['pair'],
  'trace-done': ['done'],
}

const TEXT = {
  'input-output': 'The input is a JSON array of positive integers and a positive integer k. The output is the number of index pairs whose product is divisible by k. Positions are counted, so repeated values at different positions each form their own pairs.',
  'expected-answer': 'Each pair of positions gives one yes or no answer, and the total of the yes answers is the result. The answer for this input is shown by the trace below.',
  'pair-rule': 'A pair is two different positions i and j with i less than j. The product nums[i] × nums[j] must be divisible by k, so the pair qualifies. Each unordered pair is counted once.',
  'edge-single-value': 'With one value there is no second position, so no pair exists. The answer is zero even when that value is a multiple of k.',
  'edge-k-one': 'Every integer is divisible by one, so every product qualifies. The answer is then the number of pairs of positions, which is n times (n minus 1) divided by two.',
  'edge-prime-k': 'When k is prime, a product is divisible by k only if one of its factors is divisible by k. Here the pair with 5 qualifies, while the pair of 2s does not.',
  'edge-repeated-values': 'Equal values at different positions are different pairs. Each 2 pairs with the 5 on its own, so both pairs count even though the values match.',
  'edge-no-pairs': 'If no two values multiply to a multiple of k, every pair fails the test. The answer is zero, and the trace still checks each pair once.',
  'edge-split-factors': 'Neither value alone is divisible by 6, but their product is. The test is on the product, so this pair counts even though neither value qualifies by itself.',
  'edge-large-k': 'With a larger k, more pairs fail because the product must reach a multiple of k. The four values here still give several qualifying pairs, and the count is exact.',
  'edge-every-multiple': 'Every value is a multiple of k, yet a pair still needs two positions. A single multiple has no partner, so the count is zero.',
  'only-gcd-matters': 'Only the common part of each value with k can help a product reach a multiple of k. The gcd of a value and k captures that part, and larger parts of the value do not matter.',
  'pair-needs-factors': 'A pair works when the factors it brings from its two values cover all of k together. One value may supply part of k and the other value the rest.',
  'positions-not-values': 'The count is over positions, so a value that appears three times produces three separate positions. Each of those positions forms pairs with the others.',
  'pairwise-check': 'The direct method tries every pair of positions and multiplies them. It is simple and exact, but the number of pairs grows with the square of the length.',
  'gcd-buckets': 'Values with the same gcd with k behave the same for this test. Grouping values by that gcd turns many values into a few buckets with counts.',
  'divisor-complement': 'For a bucket with gcd g and a bucket with gcd h, the pair works when g times h is a multiple of k. Matching complementary buckets avoids checking every single pair.',
  'chosen-strategy': 'This page keeps the direct pair check so each product test stays visible. The gcd grouping is the faster route for large inputs, and the trace shows the same count.',
  'trace-start': 'Before any pair is checked, the count is zero. The trace visits pairs in order, so each position j is compared with every earlier position i.',
  'trace-done': 'After every pair has been checked, the count holds the number of qualifying pairs. That number is the answer.',
}

function pairNarration(step) {
  return `Pair (${step.i}, ${step.j}) multiplies ${step.product}. ${step.ok ? `That is divisible by ${step.k ?? 'k'}, so the count goes up.` : 'That is not divisible by k, so the count stays the same.'} ${step.message}`
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frame.kind ?? frame.phase))
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: step.phase === 'pair' ? pairNarration(step) : step.message,
        step,
      }))
    }
    return [{ title: scene.title, narration: scene.title }]
  }
  if (edgeScenarios[scene.id]) {
    const example = edgeScenarios[scene.id]
    const { result } = buildTrace(example)
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this example the answer is ${result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
