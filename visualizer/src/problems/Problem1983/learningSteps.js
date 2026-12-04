// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this site, not copied from a problem statement.
export const edgeExamples = {
  fullEqual: { nums1: [1, 0, 1, 0], nums2: [0, 1, 0, 1] },
  noMatch: { nums1: [1, 1, 1], nums2: [0, 0, 0] },
  oneEqualPosition: { nums1: [1, 0, 0], nums2: [1, 1, 0] },
  singleElement: { nums1: [0], nums2: [0] },
  earliestBoundary: { nums1: [1, 0, 0, 0, 1], nums2: [0, 1, 0, 0, 0] },
}

// Balance at every boundary: boundary 0 is 0, then each index adds nums1 minus nums2.
export function boundaryBalances(nums1, nums2) {
  const out = [0]
  let b = 0
  for (let i = 0; i < nums1.length; i++) { b += nums1[i] - nums2[i]; out.push(b) }
  return out
}

const answerFor = input => buildTrace(input).result

const TEXT = {
  'input-output': [
    'The input is two binary arrays of the same length, from 1 to 50 entries each, given as one JSON object.',
    'The output is the width of the widest index interval whose sum in nums1 equals its sum in nums2, or 0 if none qualifies.',
  ],
  'expected-answer': [
    'For the current input, the visualizer computes the widest matching interval.',
    'The result is always a whole number from 0 up to the array length.',
  ],
  'segment-rule': [
    'An interval of indices from l to r minus 1 has width r minus l.',
    'Its nums1 sum equals its nums2 sum exactly when the running balance is the same at boundary l and boundary r.',
  ],
  'balance-rule': [
    'The balance at a boundary is the sum of nums1 minus nums2 over all indices before it.',
    'Two boundaries with the same balance enclose an interval whose two sums are equal.',
  ],
  'edge-length-limits': [
    'Both arrays must have the same length, and the visualizer accepts lengths from 1 to 50.',
    'Values must be 0 or 1, and an input that breaks these rules is rejected before any step runs.',
  ],
  'running-balance': [
    'Walk the arrays once and keep one number: the running balance of nums1 minus nums2.',
    'Each step changes that number by at most 1 in absolute value, so the balance moves in small steps.',
  ],
  'first-boundary': [
    'For each balance value, only the first boundary where it appears matters for the widest answer.',
    'A later boundary with the same balance would give a narrower interval against that same first boundary, so the first one is stored.',
  ],
  'repeat-means-match': [
    'When a balance repeats, the interval from its first boundary to the current boundary has equal sums.',
    'That interval width is a candidate answer, and the largest candidate is kept.',
  ],
  pairwise: [
    'Try every start index and every end index, and compare the two sums of each interval.',
    'This is correct and simple, but it checks about n squared intervals, which is slow for long arrays.',
  ],
  'sliding-window': [
    'A sliding window grows and shrinks, but the difference between the two sums can go up and down.',
    'Because it is not monotone, shrinking the window cannot be decided by one pointer, so this approach does not work here.',
  ],
  'all-boundaries': [
    'Store every boundary for each balance, then take the largest gap between two boundaries with the same balance.',
    'The answer is the same as keeping only the first boundary, but it uses more memory for no benefit.',
  ],
  'chosen-strategy': [
    'Use one pass with a map from balance to its first boundary.',
    'Each boundary is visited once, so the time is linear in the array length.',
  ],
}

const EDGE = {
  'edge-full-equal': ['When the whole arrays have equal sums, the balance at the end is 0, the same as boundary 0.', 'So the widest interval is the entire array.'],
  'edge-no-match': ['If nums1 is always ahead of nums2, the balance never returns to 0 or any earlier value.', 'No nonempty interval then has equal sums, so the answer is 0.'],
  'edge-one-equal-position': ['Sometimes only one neighbouring pair of boundaries matches.', 'The widest interval is then a single index, so the answer is 1.'],
  'edge-single-element': ['With one index, the only interval is that index itself.', 'It qualifies only when both arrays hold the same value there.'],
  'edge-earliest-boundary': ['A balance that comes back later can match an interval that started much earlier.', 'Keeping the first boundary for each balance captures the widest such interval.'],
}

const FRAME_PHASES = ['start', 'extend', 'match', 'done']

// Sentences for one trace frame. Frames come from the same run the visual uses.
function narrateFrame(frame) {
  const s = frame.snapshot
  if (frame.phase === 'start') return [frame.message, 'Every later boundary is compared against this table.', 'Only a repeated balance can create a candidate interval.']
  if (frame.phase === 'extend') {
    const delta = s.diff[s.k] - s.diff[s.k - 1]
    const seenBefore = s.diff.slice(0, s.k).includes(s.balance)
    return [
      `Index ${s.k - 1} changes the balance by ${delta}, giving ${s.balance} at boundary ${s.k}.`,
      seenBefore ? 'This balance has appeared at an earlier boundary, so the next step checks the interval between them.' : 'This balance is new, so boundary ' + s.k + ' is recorded as its first appearance.',
    ]
  }
  if (frame.phase === 'match') return [
    `Balance ${s.balance} first appeared at boundary ${s.first}.`,
    `Indices ${s.first} through ${s.k - 1} therefore have equal sums, a width of ${s.k - s.first}.`,
    `The widest width so far is ${s.widest}.`,
  ]
  return [
    frame.message,
    s.widest ? `The widest equal interval has width ${s.widest}.` : 'No balance repeated, so no nonempty interval has equal sums and the answer is 0.',
  ]
}

const trim = sentences => sentences.join(' ')

// One beat per matching trace frame for the implementation scenes; text beats otherwise.
export function getLearningSteps({ scene, run }) {
  if (FRAME_PHASES.includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: trim(narrateFrame(step)), step }))
    return [{ title: scene.title, narration: `No frame runs in the ${scene.id} phase for this input, so this step is skipped.` }]
  }
  if (scene.id === 'walkthrough' || scene.source === 'algorithm-trace') return []
  if (EDGE[scene.id]) {
    const key = { 'edge-full-equal': 'fullEqual', 'edge-no-match': 'noMatch', 'edge-one-equal-position': 'oneEqualPosition', 'edge-single-element': 'singleElement', 'edge-earliest-boundary': 'earliestBoundary' }[scene.id]
    const example = key ? edgeExamples[key] : null
    const answer = example ? answerFor(example) : null
    const tail = example ? [`For the example with nums1 ${JSON.stringify(example.nums1)} and nums2 ${JSON.stringify(example.nums2)}, the answer is ${answer}.`] : []
    return [{ title: scene.title, narration: trim([...EDGE[scene.id], ...tail]) }]
  }
  return [{ title: scene.title, narration: trim(TEXT[scene.id] ?? [scene.title]) }]
}
