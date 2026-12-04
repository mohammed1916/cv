// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed teaching inputs for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  single: { nums: [4], k: 1 },
  distinct: { nums: [1, 2, 3, 4], k: 2 },
  indexZero: { nums: [2, 2], k: 5 },
  divisorOne: { nums: [5, 5, 5], k: 1 },
  nonDivisible: { nums: [7, 7, 7], k: 3 },
  kLarger: { nums: [3, 3, 3, 3], k: 12 },
}

// The pairs the scan visits for one input, with the flags that decide each pair, plus the final answer.
export function examplePairs(example) {
  const trace = buildTrace(example)
  return {
    result: trace.result,
    pairs: trace.frames
      .filter(frame => frame.phase === 'pair')
      .map(({ i, j, same, divisible, counts }) => ({ i, j, same, divisible, counts })),
  }
}

const TEXT = {
  'input-output': 'The input is an array of integers, each from 1 to 9, together with an integer k. The answer is the number of index pairs i < j whose values are equal and whose product i * j is divisible by k. The visualization accepts up to 12 values.',
  'expected-answer': 'Every pair that passes both tests adds one to the answer. A pair that fails either test adds nothing, so the answer is the total of the passing pairs.',
  'rule-equal-divisible': 'A pair counts only when both tests pass. The values must be equal, and the zero-based index product i * j must be a multiple of k. Failing either test removes the pair.',
  'edge-single-element': 'With one element there is no second index, so there are no pairs to test. The answer is zero.',
  'edge-distinct-values': 'When every value is different, no pair has equal values, so no pair can count. The answer is zero however large k is.',
  'edge-index-zero': 'Index zero makes the product zero, and zero is divisible by every positive k. So a pair that starts at index zero counts whenever its values are equal.',
  'edge-divisor-one': 'Every integer is divisible by one, so with k equal to one only the value test matters. Each equal pair counts.',
  'edge-non-divisible-product': 'Equal values alone are not enough. A pair whose index product is not a multiple of k fails the second test and is skipped.',
  'edge-k-larger-than-products': 'When k is larger than every non-zero index product, only pairs that start at index zero can pass. Those pairs still count.',
  'edge-pair-order': 'The scan only looks at pairs where i is smaller than j, so each unordered pair is tested exactly once. Testing the reverse order would count the same pair twice.',
  'edge-empty-rejected': 'The input must contain at least one value, and the input check rejects an empty array before any step runs. There is no pair to count in that case.',
  'equal-values-first': 'The value test comes first because it filters pairs quickly. Only pairs of equal values can ever count, so the other pairs never need the index test.',
  'index-product-test': 'The index test multiplies the two zero-based indices and checks divisibility by k. The product is computed from the indices, not from the values.',
  'zero-index-pairs': 'A product with a zero factor is zero, which every k divides. Any equal pair that includes index zero therefore passes the second test.',
  'pairwise-scan': 'Checking every pair i < j applies both tests directly. It is simple and correct, and the number of pairs grows with the square of the array length.',
  'group-by-value': 'Grouping indices by value lets the scan look only at pairs inside one group. The index test is still applied to each pair, so the worst case does not improve much.',
  'skip-distinct-values': 'A value that appears once has no partner, so it can be skipped entirely. Only values that repeat need their index pairs checked.',
  'chosen-strategy': 'Scan every pair with i < j, test equal values first, then test the index product. The array is at most 12 values, so the quadratic scan is small and easy to follow.',
  'phase-start': 'Before any pair is checked, the answer starts at zero. The scan will add one for each pair that passes both tests.',
  'phase-done': 'After every pair has been visited, the running total is the answer. Nothing else changes the total once the scan ends.',
}

const PHASE_NOTE = {
  start: 'The count starts at zero.',
  pair: 'Next pair: both tests are applied to it.',
  done: 'The scan has finished.',
}

// Edge-case scenes that show a worked pair table use these examples.
const EDGE_EXAMPLE = {
  'edge-single-element': 'single',
  'edge-distinct-values': 'distinct',
  'edge-index-zero': 'indexZero',
  'edge-divisor-one': 'divisorOne',
  'edge-non-divisible-product': 'nonDivisible',
  'edge-k-larger-than-products': 'kLarger',
}

export { EDGE_EXAMPLE }

// Implementation scenes draw one beat per trace frame of their phase; a text beat is used when none match.
const PHASE_SCENES = { 'phase-start': 'start', 'phase-pair': 'pair', 'phase-done': 'done' }

export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return [{ title: scene.title, narration: TEXT[scene.id] }]
    const steps = run.frames.filter(frame => (frame.kind ?? frame.phase) === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_NOTE[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
