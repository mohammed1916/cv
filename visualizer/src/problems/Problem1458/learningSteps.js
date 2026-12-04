import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes. Each scene shows its own input, so the lesson does not depend on the page input.
// Answers were checked by exhaustive enumeration in algorithm.test.mjs.
export const EDGE_CASES = {
  'single-pair': { input: { nums1: [-4], nums2: [3] }, answer: -12 },
  'all-negative': { input: { nums1: [-3, -5, -7], nums2: [2] }, answer: -6 },
  'zero-beats-negative': { input: { nums1: [-2, 0], nums2: [3] }, answer: 0 },
  'two-negatives': { input: { nums1: [-4, -9], nums2: [-2, -1] }, answer: 18 },
  'positive-extension': { input: { nums1: [2, 3], nums2: [4, 5] }, answer: 23 },
  'negative-reset': { input: { nums1: [-2, 4], nums2: [3, 1] }, answer: 12 },
  'repeated-values': { input: { nums1: [3, 3], nums2: [3, 3] }, answer: 18 },
  'unequal-lengths': { input: { nums1: [5], nums2: [1, 2, 3] }, answer: 15 },
  'extreme-values': { input: { nums1: Array(12).fill(10), nums2: Array(12).fill(10) }, answer: 1200 },
  'skip-elements': { input: { nums1: [3, -9, 2], nums2: [4, 9, 5] }, answer: 37 },
}

// Frame kinds that drive each implementation scene. Kinds come from algorithm.js; phases are the fallback.
export const IMPLEMENTATION_KINDS = {
  borders: { kind: 'border', phase: 'start' },
  'pair-check': { kind: 'pair', phase: 'inspect' },
  'store-best': { kind: 'store', phase: 'update' },
  'final-answer': { kind: 'answer', phase: 'done' },
}

const TEXT = {
  'input-output': 'Each list holds integers, and the answer is one number: the largest dot product of two equally long nonempty subsequences. A subsequence keeps the original order but may skip values. The first list and the second list each contribute the same number of values.',
  'expected-answer': 'The answer is a single number, and it must come from at least one pair. Even when every possible product is negative, the answer cannot be an empty sum of zero.',
  'prefix-table': 'Each cell in the table answers a smaller question: the best value using only the first i values of the first list and the first j values of the second list. The full answer sits in the bottom-right cell because it covers both complete lists.',
  'keep-or-restart': 'A running total only helps the next pair when it is positive, because adding a negative total can only lower the result. So a negative running total is dropped, and the next pair starts a new subsequence.',
  'skip-or-pair': 'Each cell has three choices: skip the current value of the first list, skip the current value of the second list, or pair the two current values. Taking the largest of those three keeps the best answer for that cell.',
  'brute-force': 'Trying every pair of subsequences is simple to state and always correct, but there are exponentially many of them. With two lists of length twelve that is far too many to check, so this approach is slower than it needs to be.',
  'single-best-pair': 'Checking only the best single pair of values takes O(m * n) time and is easy to write. It misses answers that add several pairs together, such as [2, 3] with [4, 5], where the best single pair is 15 but the answer is 23.',
  'memoised-recursion': 'A recursive version asks the same question for each (i, j) and remembers each answer, so it also takes O(m * n) time. It is correct, but it needs a call stack and a cache, so the bottom-up table is simpler to follow.',
  'chosen-dp': 'Use the bottom-up table: fill each cell from the cells above, to the left and on the diagonal. It runs in O(m * n) time and space, and the choice of skip or pair keeps every subsequence rule satisfied.',
}

const TITLES = {
  'input-output': 'Input and output',
  'expected-answer': 'What the answer means',
  'prefix-table': 'Prefixes make smaller questions',
  'keep-or-restart': 'Why a negative total is dropped',
  'skip-or-pair': 'Skip or pair at each cell',
  'brute-force': 'Brute force',
  'single-best-pair': 'Single best pair',
  'memoised-recursion': 'Memoised recursion',
  'chosen-dp': 'Chosen table method',
}

// The run a scene should describe: its own fixed input for requirement scenes, otherwise the page run.
export function runForScene(scene, run) {
  const edge = EDGE_CASES[scene.id]
  return edge ? buildTrace(edge.input) : run
}

function edgeNarration(id) {
  const { answer } = EDGE_CASES[id]
  const text = {
    'single-pair': `Each list has one value, so the only choice is to pair them. The product is -12, and that is the answer even though it is negative.`,
    'all-negative': `Every possible pair here has a negative product, but an empty answer is not allowed. The least negative choice is -3 with 2, so the answer is -6.`,
    'zero-beats-negative': `Pairing -2 with 3 gives -6, while pairing 0 with 3 gives 0. Zero is larger than every negative choice, so the answer is 0.`,
    'two-negatives': `Two negative values multiply to a positive product. Pairing -9 with -2 gives 18, which is the best choice, so the answer is 18.`,
    'positive-extension': `The first pair 2 with 4 gives 8, which is positive, so the next pair 3 with 5 extends it. The total 8 plus 15 is 23, so the answer is 23.`,
    'negative-reset': `The first pair -2 with 3 gives -6, which is negative, so it is dropped rather than added to. The pair 4 with 3 gives 12 by itself, so the answer is 12.`,
    'repeated-values': `Every value is 3, so each pair gives 9 and two pairs give 18. Repeated values need no special case, and the answer is 18.`,
    'unequal-lengths': `The first list has one value, so only one value from the second list can pair with it. Pairing 5 with 3 gives 15, so the answer is 15.`,
    'extreme-values': `Both lists hold twelve copies of 10, so every pair gives 100. Twelve such pairs give 1200, which is the largest total these bounds allow.`,
    'skip-elements': `The best answer uses 3 and 2 from the first list and 9 and 5 from the second list. Skipping -9 and 4 gives 27 plus 10, so the answer is 37.`,
  }[id]
  return `${text} The expected answer is ${answer}.`
}

function sentenceNarration(id) {
  if (EDGE_CASES[id]) return edgeNarration(id)
  return TEXT[id]
}

const FRAME_STEPS = Object.entries(IMPLEMENTATION_KINDS)

// Beats for one scene. Requirement and reasoning scenes give one text beat; implementation scenes give one beat per frame.
export function getLearningSteps({ scene, run }) {
  const edge = EDGE_CASES[scene.id]
  if (edge) return [{ title: TITLES[scene.id] ?? scene.title, narration: edgeNarration(scene.id), scene: scene.id }]
  const implementation = FRAME_STEPS.find(([id]) => id === scene.id)
  if (implementation) {
    const { kind, phase } = implementation[1]
    const source = runForScene(scene, run)
    const frames = (source?.frames ?? []).filter(frame => (frame.kind ? frame.kind === kind : frame.phase === phase))
    return frames.map(frame => ({
      title: TITLES[scene.id] ?? scene.title,
      narration: `${frame.why ?? ''} ${frame.message ?? ''}`.trim(),
      frame,
    }))
  }
  const narration = sentenceNarration(scene.id)
  return narration ? [{ title: TITLES[scene.id] ?? scene.title, narration }] : []
}
