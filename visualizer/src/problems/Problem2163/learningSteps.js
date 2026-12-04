// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching examples only. None of these is copied from a problem statement.
export const edgeExamples = {
  single: [3, 1, 2],
  equal: [4, 4, 4, 4, 4, 4],
  ascending: [1, 2, 3, 4, 5, 6],
  descending: [6, 5, 4, 3, 2, 1],
  negativeAndZero: [-5, 0, -3, 2, -1, 4],
  wideRange: [100000, -100000, 0],
}

// The answer for a list of values, using the same trace as the visual.
export function answerFor(values) {
  return buildTrace({ nums: values }).result
}

// Phase sentences that explain why each implementation step exists, placed before the frame's own message.
const PHASE_WHY = {
  prefix: 'The left part keeps exactly n values, so the best left sum uses the n smallest values seen so far. A max-heap holds that group and pops its largest value when the group grows too big.',
  suffix: 'The right part keeps exactly n values, so the best right sum uses the n largest values from the right. A min-heap holds that group and pops its smallest value when the group grows too big.',
  split: 'Each split point k between n and 2n is a legal choice, and its score is the left minimum minus the right maximum.',
  done: 'Every legal split has been compared, so the smallest score is the answer.',
}

const REQUIREMENT_TEXT = {
  'rule-remove-third': 'Exactly one third of the values, which is n, must be removed. The remaining 2n values are split into a first n and a second n, and the score is the first sum minus the second sum.',
  'edge-single-group': 'With n equal to one, the list has three values and each side keeps one value. The split points are the only two choices, and both are checked.',
  'edge-equal-values': 'When every value is equal, every split gives the same score, so the answer is zero. Removing a copy of the same value changes nothing.',
  'edge-ascending': 'When the values rise, the left side already holds the smallest values, so the left sum is small and the right sum is large.',
  'edge-descending': 'When the values fall, the left side holds the largest values, so the best split must be found by comparing all of them rather than trusting the order.',
  'edge-negative-and-zero': 'Negative values and zero are ordinary numbers in the sums. The smallest sums can be negative, so the answer can be negative.',
  'edge-wide-range': 'Values can reach the limits of the input range. The sums stay exact because each side is added with plain integers.',
  'edge-tied-split': 'When a value at the boundary equals a value on the other side, either copy may be removed. The sums are identical, so the choice does not change the answer.',
  'edge-bad-length': 'The number of values must be a multiple of three. A list with any other length is rejected before the trace starts, so there is no answer to compute.',
}

const INTUITION_TEXT = {
  'split-point': 'Pick a split point k between n and 2n. Everything before k is the first part, and everything from k on is the candidate pool for the second part.',
  'left-smallest': 'For the first part, a smaller sum is better, so keep the n smallest values among the first k. Adding a larger value and dropping the biggest one keeps the sum minimal.',
  'right-largest': 'For the second part, a larger sum is better, so keep the n largest values among the values from k onward. Dropping the smallest one each time keeps the sum maximal.',
}

const ALTERNATIVE_TEXT = {
  'all-removals': 'Trying every way to remove n of the 3n values is correct but grows very fast, because there are many ways to choose which values to remove.',
  'sort-each-split': 'For each split point, sort the left part and the right part and add the smallest n and largest n. This is correct, but sorting again for every split repeats most of the work.',
  'single-heap': 'One heap can keep the left side current, but the right side needs the largest values from the other direction. Two heaps, one per side, are needed to avoid restarting the scan.',
}

const SELECTION_TEXT = {
  'chosen-strategy': 'Use two heaps. A sweep from the left keeps the smallest n sums, a sweep from the right keeps the largest n sums, and one pass over the split points compares them.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (['prefix', 'suffix', 'split', 'done'].includes(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => (frame.kind ?? frame.phase) === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `This phase has no steps for the current input. ${PHASE_WHY[scene.id]}` }]
  }
  if (scene.id === 'input-output') return [{ title: scene.title, narration: 'The input is a JSON array of 3n integers, with 3, 6, 9, 12, 15 or 18 values. The output is one integer: the smallest possible first sum minus second sum after removing n values.' }]
  if (scene.id === 'expected-answer') {
    const answer = run ? run.result : answerFor(edgeExamples.single)
    return [{ title: scene.title, narration: `For the current input the answer is ${answer}. The answer is the best score over every legal split, not the sum of any single side.` }]
  }
  if (REQUIREMENT_TEXT[scene.id]) {
    const example = scene.id === 'edge-bad-length' ? null : edgeFor(scene.id)
    const suffix = example ? ` Example ${JSON.stringify(example)}: the answer is ${answerFor(example)}.` : ''
    return [{ title: scene.title, narration: `${REQUIREMENT_TEXT[scene.id]}${suffix}` }]
  }
  if (INTUITION_TEXT[scene.id]) return [{ title: scene.title, narration: INTUITION_TEXT[scene.id] }]
  if (ALTERNATIVE_TEXT[scene.id]) return [{ title: scene.title, narration: ALTERNATIVE_TEXT[scene.id] }]
  if (SELECTION_TEXT[scene.id]) return [{ title: scene.title, narration: SELECTION_TEXT[scene.id] }]
  return [{ title: scene.title, narration: scene.title }]
}

const EDGE_EXAMPLE = {
  'edge-single-group': 'single',
  'edge-equal-values': 'equal',
  'edge-ascending': 'ascending',
  'edge-descending': 'descending',
  'edge-negative-and-zero': 'negativeAndZero',
  'edge-wide-range': 'wideRange',
  'edge-tied-split': 'equal',
}

function edgeFor(id) {
  return edgeExamples[EDGE_EXAMPLE[id]]
}
