import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes. Each one exercises a rule the solver handles differently.
// `answer` is the product the scene states; the test checks it against the solver.
export const EDGE_EXAMPLES = {
  'two-values': { nums: [6, 2], answer: 5 },
  'all-ones': { nums: [1, 1, 1], answer: 0 },
  'equal-maxima': { nums: [5, 5, 5], answer: 16 },
  'ascending-run': { nums: [1, 2, 3, 4], answer: 6 },
  'descending-run': { nums: [9, 4, 2, 1], answer: 24 },
  'late-runner': { nums: [4, 9, 2, 7], answer: 48 },
  'extreme-values': { nums: [1000, 1000], answer: 998001 },
  'ignored-values': { nums: [1, 1, 1, 1, 1, 1, 1, 8, 2], answer: 7 },
}

const EDGE_LEAD = {
  'two-values': 'With only two values there is no choice, so both values must be used.',
  'all-ones': 'When every value is 1, each reduced factor is 0, so the trivial answer is 0.',
  'equal-maxima': 'When the top values tie, the two slots still need two different positions, so the runner-up slot takes the equal value.',
  'ascending-run': 'When values keep rising, each new value becomes the largest and pushes the old largest into the runner-up slot.',
  'descending-run': 'When the largest value comes first, later smaller values never beat the stored top two.',
  'late-runner': 'A runner-up can arrive after the largest and replace a smaller runner-up without moving the largest.',
  'extreme-values': 'At the upper limit of 1000 the reduced factors are 999, and the same two-slot rule still applies.',
  'ignored-values': 'Many small values before the top two change nothing once a larger value has been stored.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of 2 to 500 integers, each from 1 to 1000. The answer is one number: the largest value of (a - 1) times (b - 1) over two different positions.',
  'two-positions': 'Two different positions must be chosen, but their values may match. Each chosen value is reduced by one before the product is taken.',
  'why-top-two': 'Each reduced factor is a value minus one, so it is zero or more. A bigger value never makes a factor smaller, so the best pair uses the two largest values.',
  'no-sort-needed': 'The product depends only on two numbers, so the rest of the list matters only through its two largest values. A full ordering does more work than the question needs.',
  'runner-slot': 'Keeping a second slot lets two equal values occupy different positions. Without that slot, a tie for first place would look like a single value.',
  'brute-force-pairs': 'Brute force tries every pair of different positions and keeps the best product. It costs O(n squared) time and O(1) extra space, so 500 values mean about 125,000 pairs. It is the simplest to check by hand but the slowest of the three.',
  'sort-then-take-two': 'Sort a copy in descending order, then use its first two values. Sorting costs O(n log n) time and O(n) extra space for the copy in common implementations. It is short and easy to trust, but it does more work than a single scan.',
  'one-pass-top-two': 'Scan once, keeping the largest and runner-up values seen so far. This takes O(n) time and O(1) extra space, the least work of the three. It is the approach this visualization follows.',
  'chosen-approach': 'The one-pass method is chosen because it reads each value once and stores only two numbers. Its steps match the trace phases in the implementation stage, so each operation can be checked against the code.',
}

// Explanations added to each trace message, keyed by the frame phase.
const PHASE_NOTE = {
  start: 'The answer starts at zero for both slots, because every value is at least 1 and zero is a safe placeholder.',
  scan: 'Each value is compared with the two stored values before anything changes.',
  update: 'Only the top two are kept, so the rest of the list never needs sorting.',
  answer: 'Each factor drops by one, so a stored value of 1 would contribute zero.',
  done: 'This is the largest product of two different positions.',
}

const IMPLEMENTATION_PHASE = {
  'start-state': 'start',
  'read-value': 'scan',
  'update-top-two': 'update',
  'form-product': 'answer',
  'return-answer': 'done',
}

function edgeNarration(id, nums, answer) {
  const top = [...nums].sort((x, y) => y - x)
  return `${EDGE_LEAD[id]} The two largest values are ${top[0]} and ${top[1]}, so the answer is (${top[0]} - 1) times (${top[1]} - 1), which is ${answer}.`
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_EXAMPLES[id]) {
    const { nums, answer } = EDGE_EXAMPLES[id]
    const trace = buildTrace({ nums })
    return [{ title: scene.title, narration: edgeNarration(id, nums, answer), example: { nums, answer }, trace }]
  }
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }]
  if (IMPLEMENTATION_PHASE[id]) {
    if (!run) return []
    const phase = IMPLEMENTATION_PHASE[id]
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[phase]}`, step }))
  }
  return []
}
