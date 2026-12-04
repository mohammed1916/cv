// Pure guided-story logic for 1437. No JSX here: the scene components live in LearningScenes.jsx.
import { buildTrace } from './algorithm.js'

// Requirement edge cases. Each has its own fixed input, the answer the solver returns, and its narration.
export const EDGE_CASES = {
  'no-ones': {
    input: { nums: [0, 0, 0, 0], k: 3 }, answer: true,
    narration: 'This array has no ones, so there is no pair of ones to compare. The scan never stores a position and reaches the end without finding a short gap. The answer is true.',
  },
  'single-one': {
    input: { nums: [0, 1, 0], k: 5 }, answer: true,
    narration: 'One one has no neighbour, so no gap is ever measured. The value k = 5 never matters, even though it is larger than the array. The answer is true.',
  },
  'zero-k': {
    input: { nums: [1, 1, 1], k: 0 }, answer: true,
    narration: 'When k is zero, a gap of zero zeros is already enough. Adjacent ones therefore pass the check, because zero is not less than zero. The answer is true.',
  },
  'adjacent-ones': {
    input: { nums: [0, 1, 1, 0], k: 1 }, answer: false,
    narration: 'The two ones touch, so there are zero zeros between them. Zero is less than k = 1, so the scan returns early. The answer is false.',
  },
  'exact-gap': {
    input: { nums: [1, 0, 0, 1], k: 2 }, answer: true,
    narration: 'The two ones are separated by exactly two zeros. Two is not less than k = 2, so the check passes, and a gap equal to k is allowed. The answer is true.',
  },
  'one-short-gap': {
    input: { nums: [1, 0, 1], k: 2 }, answer: false,
    narration: 'Only one zero lies between the ones. One is less than k = 2, so the rule fails. The answer is false.',
  },
  'outer-zeros': {
    input: { nums: [0, 1, 0, 0, 0, 1, 0], k: 3 }, answer: true,
    narration: 'The zeros before the first one and after the last one do not separate any pair. Only the three zeros between the two ones are counted, and three is enough for k = 3. The answer is true.',
  },
  'early-stop': {
    input: { nums: [1, 0, 0, 1, 1, 0, 0, 1], k: 2 }, answer: false,
    narration: 'The first pair has two zeros between them, which is enough. The next pair touches, so the scan returns false there and never checks the one at position 7. The answer is false.',
  },
  'longest-input': {
    input: { nums: [1, ...Array(28).fill(0), 1], k: 28 }, answer: true,
    narration: 'This is the longest array the input accepts, with a one at each end. The 28 zeros between the ones exactly meet k = 28. The answer is true.',
  },
}

// Story text for the other text scenes. Each narration is 2 to 4 full sentences.
const TEXT = {
  'input-output': 'The input is an object holding an array nums of zeros and ones, and a number k. The answer is true when every pair of neighbouring ones has at least k zeros between them, and false otherwise.',
  goal: 'Think of each one as a person who needs k empty seats before the next person. The rule is checked only for neighbouring ones. A single one, or no ones at all, can never break it.',
  'neighbours-suffice': 'Take two ones that are not neighbours, with at least one other one between them. The zeros between them are the zeros of the neighbouring gaps inside that span, added together. So if each neighbouring gap already holds k zeros, the wider span holds at least k as well.',
  'index-difference': 'The difference i minus last counts every step from the earlier one to the later one, including the later one itself. Subtracting one removes that later one, which leaves only the positions strictly between them. Those positions hold zeros, because no other one lies between two neighbours.',
  'remember-latest': 'The scan only needs to remember the position of the most recent one. When a new one appears, the most recent one is exactly its neighbour on the left. Older ones are farther away, and the neighbour checks already cover them.',
  'brute-force-pairs': 'The most direct method compares every pair of ones and counts the zeros between each pair. With m ones this makes about m squared comparisons, which is slow when many ones are present. It needs only constant extra space, so it is simple but costly.',
  'window-check': 'For each one, look at the next k positions and report false if another one appears there. This costs up to k steps per one, so the total is O(n times k). It is easy to explain, but it slows down as k grows.',
  'collect-positions': 'A middle option first records every position of a one in a list, then compares each entry with the next. It runs in O(n) time, but the list grows with the number of ones and takes extra memory. The list is not needed, because the previous one can be kept in a single variable.',
  'choose-last': 'The chosen method is one pass that remembers only the latest one. Each position is read once, so the time is O(n), and only one stored value is kept, so the extra space is O(1). It is as short to write as the list method and avoids storing the list.',
}

// Implementation scenes: which trace frame kinds each scene draws its beats from.
export const IMPLEMENTATION_KINDS = {
  'set-last': ['start'],
  'read-position': ['visit'],
  'measure-gap': ['measure'],
  'remember-one': ['remember'],
  'return-answer': ['reject', 'accept'],
}

const IMPLEMENTATION_REASON = {
  'set-last': 'The solver starts with no remembered one, so the first one has nothing to compare with.',
  'read-position': 'Each position is read once, from left to right, so every one is met in order.',
  'measure-gap': 'A gap is measured only when an earlier one exists, and it is compared with k.',
  'remember-one': 'Storing this position makes it the neighbour that the next one is compared with.',
  'return-answer': 'The answer is decided here: a short gap returns false at once, and a finished scan returns true.',
}

/** The fixed trace for a requirement edge scene. */
export function edgeRun(sceneId) {
  const edge = EDGE_CASES[sceneId]
  return edge ? buildTrace(edge.input) : null
}

// Beats for one scene. Text scenes give one beat; edge scenes give one beat with a fixed example; implementation
// scenes give one beat per matching trace frame.
export function getLearningSteps({ scene, run }) {
  const edge = EDGE_CASES[scene.id]
  if (edge) return [{ title: scene.title, narration: edge.narration, example: edge.input }]
  if (IMPLEMENTATION_KINDS[scene.id]) {
    const kinds = IMPLEMENTATION_KINDS[scene.id]
    const frames = (run?.frames ?? []).filter(frame => kinds.includes(frame.kind))
    if (!frames.length) return [{ title: scene.title, narration: 'This operation is not needed for the current input.', step: null }]
    return frames.map(step => ({ title: scene.title, narration: `${IMPLEMENTATION_REASON[scene.id]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
