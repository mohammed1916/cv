// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: [1],
  zero: [0],
  allOnes: [1, 1, 1],
  allZeros: [0, 0, 0],
  tie: [0, 1],
  leadingZeros: [0, 0, 1, 1, 1],
}

// The trace phase each implementation scene draws its beats from.
export const IMPLEMENTATION_PHASE = {
  'implement-start': 'start',
  'implement-prefix': 'prefix',
  'implement-count': 'count',
  'implement-done': 'done',
}

const PHASE_TEXT = {
  start: 'Start the prefix list with balance 0, the boundary before the first element.',
  prefix: 'Each element moves the running balance by +1 for a one or -1 for a zero, and each balance is stored in the prefix list.',
  count: 'For this end boundary, the code compares it with each earlier boundary and counts the strictly smaller balances. Each match is one subarray that ends here.',
  done: 'Every end boundary has been counted, so the running total is the answer. The trace returns it modulo 1000000007.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of 0s and 1s, with 1 to 40 entries in this visualizer. The output is one number: how many contiguous subarrays contain more ones than zeros, taken modulo 1000000007. The parser rejects any other shape before the trace starts.',
  'expected-answer': 'The answer counts every subarray whose ones outnumber its zeros. Each counted subarray is one pair of prefix boundaries, so the number is the total of those pairs. The value shown here is the same one the trace returns.',
  'subarray-rule': 'A subarray is a contiguous run of elements, and it qualifies when it has strictly more ones than zeros. A subarray with equal counts does not qualify. The answer is the number of qualifying subarrays, not the number of ones.',
  'edge-empty': 'An empty array has no subarray to count, so the parser requires at least one entry. The input check reports this before any step runs. The trace never starts for an empty array.',
  'balance-prefix': 'Map each 1 to +1 and each 0 to -1, then take running sums starting at 0. The balance of nums[i..j] is prefix[j+1] minus prefix[i], so each subarray is a difference of two prefix boundaries. A positive difference means more ones than zeros.',
  'earlier-smaller': 'For a fixed end boundary, a start boundary gives a qualifying subarray exactly when its prefix is strictly smaller than the end prefix. The question becomes: how many earlier prefixes are smaller than the current one?',
  'counting-pairs': 'Adding those smaller earlier prefixes for every end boundary gives the answer. Each pair with i before j and prefix[i] below prefix[j] is one subarray. Equal prefixes are never counted.',
  'enumerate-subarrays': 'The direct approach tries every start and end and keeps running counts of ones and zeros. It is simple and correct, and it does roughly n squared steps. It does not reuse the balance structure across starts.',
  'prefix-pairs': 'Compare each end boundary with every earlier boundary and count the strictly smaller balances. Each comparison is one check on a plain number. This method is quadratic in the number of boundaries, which is fine at this size.',
  'fenwick-balances': 'Sweep the end boundaries from left to right and keep a Fenwick tree over balances shifted to non-negative indices. Each query counts smaller earlier balances in logarithmic time. The total becomes about n log n, but the individual comparisons are no longer visible.',
  'chosen-strategy': 'This visualizer uses the prefix-pair count because each comparison is visible and matches the code line by line. The Fenwick version scales better for long inputs but hides the comparisons. With at most 40 entries here, the simpler count is enough.',
}

// Edge cases: the scene narrates the rule it shows, then the answer the authored example produces.
const EDGE = {
  'edge-single-one': { input: 'single', text: 'A single one is one subarray with more ones than zeros. It is the smallest case with a positive answer.' },
  'edge-single-zero': { input: 'zero', text: 'A single zero has no ones, so its only subarray does not qualify. The answer is zero.' },
  'edge-all-ones': { input: 'allOnes', text: 'When every element is 1, every nonempty subarray qualifies. Each length adds one subarray per start position.' },
  'edge-all-zeros': { input: 'allZeros', text: 'When every element is 0, no subarray has more ones than zeros. The balances only fall, so nothing is counted.' },
  'edge-equal-balance': { input: 'tie', text: 'In [0,1] the prefix balances are 0, -1, 0, so the two boundaries with balance 0 tie and are not counted. Only the pair with -1 below 0 counts.' },
  'edge-half-is-not-more': { input: 'tie', text: 'The subarray [0,1] has one zero and one one, so it is not more ones than zeros and is skipped. Equality is exactly what the strict comparison removes.' },
  'edge-leading-zeros': { input: 'leadingZeros', text: 'Leading zeros push the balance negative before the ones bring it back up. For [0,0,1,1,1] the balances run 0, -1, -2, -1, 0, 1, and the qualifying subarrays are counted from those values.' },
  'edge-empty': { input: null, text: 'An empty array has no subarray to count, so the parser requires at least one entry. The input check reports this before any step runs.' },
}

function answerFor(input) {
  return input ? buildTrace(input).result : null
}

// Narration for an edge-case scene: its rule, then the answer its authored example produces.
export function edgeAnswer(sceneId) {
  const edge = EDGE[sceneId]
  if (!edge) return null
  return answerFor(edge.input === null ? null : edgeExamples[edge.input])
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const steps = run?.frames?.filter(frame => frame.phase === phase) ?? []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_TEXT[phase] }]
  }
  const edge = EDGE[scene.id]
  if (edge) {
    const answer = edgeAnswer(scene.id)
    const narration = answer === null ? edge.text : `${edge.text} The answer for this example is ${answer}.`
    return [{ title: scene.title, narration }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
