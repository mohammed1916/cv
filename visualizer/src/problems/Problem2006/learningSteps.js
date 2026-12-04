// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None is copied from a problem statement.
export const edgeExamples = {
  noPair: { nums: [1, 2, 4], k: 5 },
  bothSides: { nums: [1, 5, 3], k: 2 },
  single: { nums: [4], k: 1 },
  repeats: { nums: [1, 1, 3, 3], k: 2 },
  equalValues: { nums: [6, 6, 6], k: 1 },
  boundary: { nums: [1, 100], k: 99 },
}

// Expected answers for the examples above, checked by the node test.
export const edgeAnswers = {
  noPair: 0,
  bothSides: 2,
  single: 0,
  repeats: 4,
  equalValues: 0,
  boundary: 1,
}

const IMPLEMENTATION = {
  start: 'Start with an empty count map and zero pairs. No value has been read yet.',
  value: 'Look up value minus k and value plus k in the counts. Each earlier copy of either partner adds one pair.',
  record: 'Add the current value to the counts only after its lookup. That keeps a value from pairing with itself when k is at least 1.',
  done: 'The running total is the answer. Each pair was counted once, when its later index was read.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with nums and k. nums holds 1 to 40 whole numbers from 1 to 100, and k is a whole number from 1 to 99. The output is the number of index pairs i less than j whose absolute difference is k.',
  'lookup-partners': 'For a value v, the only earlier values that can pair with it are v minus k and v plus k. Every other earlier value differs by a different amount. So each value needs just two lookups, not a scan of the whole prefix.',
  'one-pass-counts': 'A count map stores how many times each value has appeared so far. One pass through the array is enough, because each lookup only needs earlier values. The map is the memory of the scan.',
  'record-after-lookup': 'The current value is recorded after its lookup, so it cannot pair with its own occurrence. Later values will then find it in the map. Reading first and recording second keeps every pair counted exactly once.',
  'pairwise-scan': 'Checking every index pair i less than j is correct and easy to state. It does about n squared over two comparisons, which is slow when n is large.',
  'sorted-two-pointers': 'Sorting the values lets two pointers find pairs with a gap of k. Sorting costs n log n, and the counting must still handle repeated values carefully.',
  'value-array': 'Values are at most 100, so a fixed array of 101 counts also works. It gives the same lookups without hashing, but it only fits this value range.',
  'chosen-strategy': 'Use a count map and one pass. Each value does two lookups and one insert, so the total work is about n steps.',
}

// Edge-case scenes: one scene per edge case. Each scene shows its own authored example (where it has one).
const EDGE = {
  'edge-no-pair': {
    caseText: 'No values differ by the requested amount',
    example: 'noPair',
    say: (ex, a) => [`No two values here are exactly ${ex.k} apart, so no index pair qualifies.`, `Every lookup for value minus k or value plus k finds nothing, and the answer is ${a}.`],
  },
  'edge-both-sides': {
    caseText: 'Both smaller and larger prior values contribute',
    example: 'bothSides',
    say: (ex, a) => ['The last value, 3, has an earlier partner below it (1) and one above it (5), and both count.', `With k = ${ex.k}, the answer is ${a}.`],
  },
  'edge-single-entry': {
    caseText: 'One entry cannot form a pair',
    example: 'single',
    say: (ex, a) => ['There is only one value, so there is no earlier value to pair with.', `The answer is ${a}.`],
  },
  'edge-repeats': {
    caseText: 'Repeated values multiply pairs',
    example: 'repeats',
    say: (ex, a) => ['Each 3 pairs with each earlier 1, so the two 3s and two 1s give four index pairs.', `The answer is ${a}.`],
  },
  'edge-equal-values': {
    caseText: 'Equal values never pair when k is at least 1',
    example: 'equalValues',
    say: (ex, a) => [`Equal values differ by 0, which is never k when k is ${ex.k}.`, `The answer is ${a}.`],
  },
  'edge-boundary-k': {
    caseText: 'Largest k with values at both ends',
    example: 'boundary',
    say: (ex, a) => ['The values 1 and 100 differ by exactly 99, the largest allowed k.', `The answer is ${a}.`],
  },
  'edge-order': {
    caseText: 'Order of values does not change the count',
    example: 'bothSides',
    reversed: true,
    say: (ex, a) => ['The same values in reverse order form the same pairs, because each pair is counted by its two indexes.', `The answer stays ${a}.`],
  },
  'edge-empty-input': {
    caseText: 'Empty input is rejected',
    example: null,
    say: () => ['An empty nums array is rejected by the input check, so no trace starts.', 'The problem needs at least one value before any pair can exist.'],
  },
}

function edgeExample(config) {
  if (!config.example) return null
  const base = edgeExamples[config.example]
  const nums = config.reversed ? [...base.nums].reverse() : base.nums
  const answer = buildTrace({ nums, k: base.k }).result
  return { nums, k: base.k, answer }
}

// Implementation scenes: one beat per trace frame whose phase matches the scene id.
// Problem, requirement, intuition and alternative scenes: one text beat each.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: `${IMPLEMENTATION[scene.id]} ${step.message}`, step }))
  }
  if (EDGE[scene.id]) {
    const config = EDGE[scene.id]
    const example = edgeExample(config)
    const answer = example ? example.answer : null
    return [{ title: scene.title, narration: config.say(example ?? {}, answer).join(' '), example, edgeCase: config.caseText }]
  }
  if (scene.id === 'expected-answer') {
    const result = run?.result
    const text = result === undefined
      ? 'The expected answer is the number of index pairs whose absolute difference is k. It is a single count, not a list of pairs.'
      : `For the current input, the expected answer is ${result}. It counts index pairs i less than j whose absolute difference is k.`
    return [{ title: scene.title, narration: text }]
  }
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }]
  return [{ title: scene.title, narration: scene.title }]
}
