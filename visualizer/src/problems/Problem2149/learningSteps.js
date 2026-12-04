// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None is copied from a problem statement. Each is balanced and has no zeros.
export const edgeExamples = {
  alternating: [4, -3, 2, -7],
  negativesFirst: [-2, -5, 6, 3],
  smallest: [1, -1],
  largeValues: [-100000, 99999, -7, 8],
  repeatedMagnitude: [-5, 5, -5, 5],
  longRun: [-4, -6, -8, 1, 2, 3],
}

// The answer each example must produce, worked out by hand from the sign rule.
export const expectedResults = {
  alternating: [4, -3, 2, -7],
  negativesFirst: [6, -2, 3, -5],
  smallest: [1, -1],
  largeValues: [99999, -100000, 8, -7],
  repeatedMagnitude: [5, -5, 5, -5],
  longRun: [1, -4, 2, -6, 3, -8],
}

// Which authored example each edge-case scene demonstrates.
const EDGE_EXAMPLE = {
  'edge-alternating': 'alternating',
  'edge-negatives-first': 'negativesFirst',
  'edge-smallest': 'smallest',
  'edge-large-values': 'largeValues',
  'edge-repeated-magnitudes': 'repeatedMagnitude',
  'edge-long-run': 'longRun',
  'edge-order-kept': 'longRun',
  'edge-ends-positive': 'negativesFirst',
}

export function edgeInputFor(sceneId) {
  const key = EDGE_EXAMPLE[sceneId]
  return key ? { key, nums: edgeExamples[key] } : null
}

const TEXT = {
  'input-output': 'The input is an even-length array of non-zero integers with equally many positive and negative values. The output is a rearranged array in which signs alternate, starting with a positive value.',
  'expected-answer': 'Every positive value goes to an even index and every negative value to an odd index. Within each sign, the original order is kept.',
  'sign-rule': 'Only the sign decides the slot. A value’s magnitude does not change where it goes, and the relative order among positives and among negatives must survive.',
  'edge-alternating': 'When the signs already alternate, every value is already in a correct slot. The output equals the input, so the algorithm must leave the order untouched.',
  'edge-negatives-first': 'Here the first value is negative, but the answer must start with a positive. The positives move to the even slots even though they appear later in the input.',
  'edge-smallest': 'The smallest balanced input has one positive and one negative value. The positive must come first, so the answer is the pair in that order.',
  'edge-large-values': 'Magnitude does not affect placement. A value near the limit still goes to the slot chosen by its sign alone.',
  'edge-repeated-magnitudes': 'The same magnitude can appear with both signs. Five and negative five are different values with different slots, so both must be kept.',
  'edge-long-run': 'Three negatives arrive before any positive. Each negative waits in its own write pointer while the positives fill the even slots in order.',
  'edge-order-kept': 'Within the positive group, the first positive written is the first one encountered. The same holds for negatives, so the two pointers never reorder a sign group.',
  'edge-ends-positive': 'The last input value is positive. It still lands in the next free even slot, which shows that the final value is placed by the same rule as the others.',
  'even-odd-slots': 'The output has fixed slots: even indices for positives and odd indices for negatives. Knowing the sign alone tells you where a value must go.',
  'pointers-keep-order': 'Two pointers, one per sign, move forward by two each time they place a value. Because each pointer only moves forward, the encounter order is preserved.',
  'one-pass': 'Each value is read once and written once. No value needs to be revisited, so a single left-to-right pass is enough.',
  'two-lists': 'Collect positives and negatives into two separate lists, then interleave them. This is correct and easy to read, but it stores two extra lists before writing the answer.',
  'stable-sort': 'A stable sort by sign keeps the order inside each sign group. It works, but sorting costs more than one linear pass.',
  'swap-in-place': 'Swapping a misplaced value with the next wrong-sign value is fast, but it moves values out of their original order. That breaks the order requirement, so it is rejected.',
  'chosen-strategy': 'Use two write pointers into one result array. One pass, one output array, and each sign group keeps its encounter order.',
}

const WHY = {
  start: 'The two pointers begin at their first slots: p at index 0 for positives, q at index 1 for negatives.',
  positive: 'A positive value is written at the even pointer, then that pointer advances by two.',
  negative: 'A negative value is written at the odd pointer, then that pointer advances by two.',
  done: 'Every value has been placed, so the result is the alternating array.',
}

const FALLBACK = {
  start: 'The two pointers begin at slots 0 and 1.',
  positive: 'This input has no positive value to place at an even slot.',
  negative: 'This input has no negative value to place at an odd slot.',
  done: 'The result is ready once every value has been placed.',
}

const PHASE_SCENES = ['start', 'positive', 'negative', 'done']

// Implementation beats are the trace frames whose kind or phase matches the scene id.
export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES.includes(scene.id)) {
    const frames = run?.frames?.filter(frame => frame.kind === scene.id || frame.phase === scene.id) ?? []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${WHY[scene.id]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  const edge = edgeInputFor(scene.id)
  if (edge) {
    const answer = buildTrace({ nums: edge.nums }).result.join(', ')
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For [${edge.nums.join(', ')}] the answer is [${answer}].` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
