// Pure JS (no JSX): narration and beats for the guided story. Edge-case scenes use fixed inputs so their
// stated answers never depend on the input the learner typed. Implementation scenes draw from run.frames.
import { buildTrace } from './algorithm.js'

// Each requirement scene is one edge case. `answer` is the value the narration states; the test checks it.
export const EDGE_CASES = [
  { id: 'single-value', title: 'One value', input: [7], answer: 0,
    sentences: ['A single value leaves no room for a left part, a split, and a right part.', 'Every triple needs at least two positions, so no triple exists.', 'The answer is 0.'] },
  { id: 'two-equal', title: 'Two equal values', input: [1, 1], answer: 1,
    sentences: ['With two equal values, the only triple is start 0, split 1, end 1.', 'The left part is 1 and the right part is 1, so they match.', 'The answer is 1.'] },
  { id: 'two-different', title: 'Two different values', input: [1, 2], answer: 0,
    sentences: ['With two different values, the only triple has parts 1 and 2.', 'Those parts never match, so the triple is rejected.', 'The answer is 0.'] },
  { id: 'whole-xor-zero', title: 'Whole array XORs to zero', input: [1, 2, 3], answer: 2,
    sentences: ['The whole array XORs to 0 because 1 XOR 2 XOR 3 is 0.', 'That makes the outer prefix pair match, and each middle split between them counts.', 'There are two middle positions, so the answer is 2.'] },
  { id: 'all-zeros', title: 'All zeros', input: [0, 0, 0, 0], answer: 10,
    sentences: ['Every segment of zeros XORs to 0, so every index triple is valid.', 'Four positions give ten index triples in total.', 'The answer is 10.'] },
  { id: 'repeated-run', title: 'Repeated run', input: [4, 4, 4], answer: 2,
    sentences: ['In a run of three equal values, the pairs of neighbours each match.', 'The first and second values match with one middle choice, and so do the second and third.', 'The answer is 2.'] },
  { id: 'zero-middle', title: 'Zero in the middle', input: [5, 0, 5], answer: 2,
    sentences: ['The zero in the middle does not match anything, but the outer values do.', 'The whole array XORs to 0, so the outer prefix pair counts both middle splits.', 'The answer is 2.'] },
  { id: 'value-extremes', title: 'Largest values', input: [255, 0, 255, 255], answer: 5,
    sentences: ['255 is the largest value allowed, and XOR keeps results within the same eight bits.', 'The prefix values here are 0, 255, 255, 0, and 255, so several pairs match.', 'Those pairs contribute 5 triples in total, so the answer is 5.'] },
  { id: 'no-matching-prefix', title: 'No matching prefix', input: [1, 2, 4], answer: 0,
    sentences: ['The prefix XORs are 0, 1, 3, and 7, and all four are different.', 'No two prefixes match, so no segment XORs to 0 and no split can work.', 'The answer is 0.'] },
  { id: 'longest-input', title: 'Longest input', input: [11, 48, 85, 122, 159, 196, 233, 14, 51, 88, 125, 162, 199, 236, 17, 54, 91, 128, 165, 202, 239, 20, 57, 94, 131, 168, 205, 242, 23, 60], answer: 44,
    sentences: ['This is the largest input the visualization accepts, with 30 values.', 'Its prefix table has 31 entries, and several pairs of equal prefixes add their middle choices.', 'Those pairs total 44 triples, so the answer is 44.'] },
]

const EDGE = Object.fromEntries(EDGE_CASES.map(c => [c.id, c]))

const TEXT = {
  'input-output': ['The input is a JSON array of integers from 0 to 255, with between 1 and 30 entries in this visualization.', 'The output is one number: how many index triples i < j ≤ k make the XOR of arr[i..j-1] equal the XOR of arr[j..k].'],
  'triple-meaning': ['A triple picks a start i, a split j, and an end k.', 'The left part is arr[i] through arr[j-1], the right part is arr[j] through arr[k], and the triple counts when the two parts have the same XOR.'],
  'xor-segment': ['Comparing two parts directly means XORing their values every time, which repeats work.', 'Prefix XOR at position p is the XOR of everything before p, so the XOR of arr[i..k] is pre[i] XOR pre[k+1].'],
  'zero-means-equal': ['Two parts have equal XOR exactly when their combined XOR is zero, because x XOR x is 0.', 'So the check reduces to one comparison: pre[i] must equal pre[k+1].'],
  'middle-count': ['Once a matching pair i and k is found, every split j from i+1 up to k gives two parts with equal XOR.', 'That is k - i choices, so the solver adds k - i in one step.'],
  'brute-force': ['Try every triple i < j ≤ k and compute both XORs for each one.', 'With running XORs the cost is about O(n^3) time and O(1) space, and recomputing each XOR from scratch makes it O(n^4). It is simple to write, but it becomes slow quickly.'],
  'prefix-pairs': ['Build the prefix XORs once, then compare every pair of prefix positions a < b.', 'Each matching pair adds b - a - 1 triples in constant time, giving O(n^2) time and O(n) space. This is the approach the visualization traces.'],
  'grouped-prefix': ['Group prefix positions by their value and keep a count and an index total for each value.', 'For each position, earlier positions with the same value contribute in one arithmetic step, so the work is O(n) time with a hash map and O(n) space. It is the fastest of the three, but the arithmetic is harder to follow step by step.'],
  'chosen-approach': ['We keep prefix pairs because it is a direct translation of the key fact: equal prefix values mean a valid segment.', 'Its O(n^2) work is easy to follow in the trace and stays fast for the input sizes this visualization accepts.', 'The grouped version is a natural next step once the pair version is clear.'],
}

const IMPLEMENTATION = {
  'build-prefix': { phase: 'prefix', reason: 'Compute the prefix XORs first, so every later segment check becomes one comparison.' },
  'choose-start': { phase: 'scan', reason: 'Fix a start index a and then consider every end that follows it.' },
  'check-pair': { phase: 'pair', reason: 'Compare pre[a] with pre[c+1]: equal values mean arr[a..c] XORs to 0.' },
  'count-middles': { phase: 'count', reason: 'A matching pair adds c - a triples, one for each middle split.' },
  'report-answer': { phase: 'answer', reason: 'The total after the last frame is the answer.' },
}

export const IMPLEMENTATION_PHASES = Object.fromEntries(Object.entries(IMPLEMENTATION).map(([id, { phase }]) => [id, phase]))

// Beat helper: `step` is a run frame when the scene draws from the trace.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  if (EDGE[id]) {
    const edge = EDGE[id]
    return [{ title: scene.title, narration: edge.sentences.join(' '), edge: { input: edge.input, answer: edge.answer } }]
  }
  if (IMPLEMENTATION[id]) {
    const { phase, reason } = IMPLEMENTATION[id]
    const frames = (run?.frames ?? []).filter(f => f.phase === phase)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${reason} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${reason} This input never reaches this step, so nothing is drawn here.` }]
  }
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id].join(' ') }]
  return [{ title: scene.title, narration: scene.title ?? '' }]
}
