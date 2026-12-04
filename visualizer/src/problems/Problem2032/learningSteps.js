// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching examples. Each input is written for this visualizer; none is copied from a problem statement.
export const edgeExamples = {
  copies: { input: { nums1: [9, 9, 9, 9], nums2: [5], nums3: [5] }, expected: [5] },
  allThree: { input: { nums1: [3, 8], nums2: [8, 3], nums3: [3, 8, 8] }, expected: [3, 8] },
  twoSources: { input: { nums1: [4, 6], nums2: [6, 9], nums3: [1] }, expected: [6] },
  disjoint: { input: { nums1: [1, 2], nums2: [3], nums3: [4] }, expected: [] },
  boundary: { input: { nums1: [1, 100], nums2: [100], nums3: [50] }, expected: [100] },
  singleElements: { input: { nums1: [1], nums2: [2], nums3: [1] }, expected: [1] },
}

// Which edge example each edge-case scene explains.
export const exampleKeyFor = {
  'edge-copies-one-array': 'copies',
  'edge-all-three': 'allThree',
  'edge-two-sources': 'twoSources',
  'edge-disjoint': 'disjoint',
  'edge-boundary-values': 'boundary',
  'edge-single-elements': 'singleElements',
}

// Trace phase that each implementation scene draws its beats from.
const PHASE_FOR_SCENE = {
  'build-sets': 'start',
  'count-arrays': 'count',
  'return-answer': 'done',
}

const TEXT = {
  'input-output': 'The input is three arrays of whole numbers, each from 1 to 100. The output is a list of the values that appear in at least two of the three arrays.',
  'expected-answer': 'The answer is a list of distinct values. Each listed value appears in at least two arrays, and no other value is listed.',
  'values-rule': 'A value counts once for each array that contains it, however many copies that array holds. A value is kept when it appears in at least two of the three arrays. Repeats inside one array never add to the total.',
  'membership-per-array': 'For each value, the question is which arrays contain it. Each array answers yes or no, so the value’s membership is a count from zero to three.',
  'distinct-first': 'Duplicates do not change the outcome, so each value needs one decision. The trace visits each distinct value once and records its array count.',
  'two-of-three-count': 'Counting the arrays for a value is enough to decide it. Two or three arrays keep the value, while zero or one array drops it.',
  'pairwise-scan': 'Scanning every array for every value is correct and easy to reason about. It repeats work, because each array is searched again for each value.',
  'bitmask-per-value': 'A value can store its membership as three bits, one per array. Keeping values whose bits hold at least two ones is correct, but it adds bit handling to the explanation.',
  'membership-set': 'Turning each array into a set makes each membership test a single lookup. Counting the sets that contain a value is then a short check.',
  'chosen-strategy': 'Build one set per array, then count the sets for each distinct value. This keeps every membership test to a lookup and visits each value once.',
  'edge-empty-rejected': 'An array with no values is outside the input rules, so the visualizer rejects it before any step runs.',
  'edge-max-length': 'Each array may hold up to 20 values. A full-length input is still a single trace, and every value that appears in all three arrays is kept.',
}

function exampleBeat(scene, key, lead) {
  const result = buildTrace(edgeExamples[key].input).result
  return [{ title: scene.title, narration: `${lead} Answer for this example: ${JSON.stringify(result)}.` }]
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `This input has no trace frame in the ${phase} phase, so the step is shown as text only.` }]
  }
  if (exampleKeyFor[scene.id]) {
    const leads = {
      'edge-copies-one-array': 'Copies inside one array count once, so 9 repeating only in nums1 is not kept.',
      'edge-all-three': 'A value that appears in all three arrays is kept, and it is listed once.',
      'edge-two-sources': 'A value in exactly two arrays is kept, even when the third array lacks it.',
      'edge-disjoint': 'When no value appears in two arrays, the answer is empty.',
      'edge-boundary-values': 'The smallest and largest allowed values follow the same rule as every other value.',
      'edge-single-elements': 'Arrays of one element each still follow the two-of-three rule.',
    }
    return exampleBeat(scene, exampleKeyFor[scene.id], leads[scene.id])
  }
  if (scene.id === 'edge-empty-rejected') {
    let message = 'The parser accepted the input.'
    try { parseInput('{"nums1":[],"nums2":[1],"nums3":[1]}') } catch (error) { message = error.message }
    return [{ title: scene.title, narration: `${TEXT['edge-empty-rejected']} The check reports: ${message}` }]
  }
  if (scene.id === 'edge-max-length') {
    const full = Array.from({ length: 20 }, (_, i) => i + 1)
    const result = buildTrace({ nums1: full, nums2: full, nums3: full }).result
    return [{ title: scene.title, narration: `${TEXT['edge-max-length']} With the same 20 values in all arrays, the answer has ${result.length} values.` }]
  }
  if (scene.id === 'values-rule') {
    return [{ title: scene.title, narration: TEXT['values-rule'] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
