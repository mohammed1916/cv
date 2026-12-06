// Scene-to-frame mapping for the guided story. Pure JS, with no JSX, so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs for the edge-case scenes. They are written for this visualizer and are not copied from any problem statement.
export const edgeExamples = [
  { id: 'pair', label: 'Two values', nums: [6, -4], target: 2 },
  { id: 'equal', label: 'Equal values', nums: [5, 1, 5], target: 10 },
  { id: 'reuse', label: 'One copy of a value', nums: [4, 1, 3], target: 8 },
  { id: 'zeroNegative', label: 'Zero and negatives', nums: [0, -3, 7, -7], target: 0 },
  { id: 'noPair', label: 'No pair', nums: [2, 7, 11, 15], target: 30 },
  { id: 'late', label: 'Late complement', nums: [8, 1, 9, 4, 6], target: 10 },
]

// Returns the answer pair for an authored example, or null when no pair reaches the target.
export function solveExample(example) {
  return buildTrace({ nums: example.nums, target: example.target }).result
}

// Each implementation scene shows the trace frames of one phase from the algorithm.
export const TRACE_SCENE_PHASES = {
  'map-start': 'start',
  'scan-element': 'loop',
  'compute-complement': 'calc',
  'check-map': 'check',
  'pair-found': 'found',
  'store-value': 'store',
  'return-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON object with an array of integers called nums and a target integer. The answer is two different indices whose values add up to the target. The visualizer draws the array with its index for each position.',
  'expected-answer': 'For the current input, the answer is shown below. A returned pair is ordered as the earlier index followed by the later index. When no pair reaches the target, the answer is none.',
  'pair-rule': 'A pair must use two different positions in the array. The two values may be equal, but a single position can never be paired with itself. The answer is the pair of indices, not the values.',
  'scan-once': 'One pass over the array can find the pair if each value remembers what it needs. Reading each element once keeps the work proportional to the array length. The rest of the story builds the memory that makes this possible.',
  'complement-memory': 'For each value, the partner it needs is the target minus that value. A map from values already seen to their indices answers whether that partner appeared earlier. Each lookup takes a single step on average.',
  'store-after-check': 'An element is checked against earlier elements before it is stored. This order stops a value from pairing with itself. The stored value then becomes a candidate partner for later elements.',
  'brute-force-pairs': 'The simplest method tries every pair of positions and tests the sum. It is correct, but the number of pairs grows with the square of the array length. For large arrays this is too slow.',
  'sort-two-pointers': 'Sorting the values lets two pointers move inward until their sum matches the target. The original indices are lost by sorting, so extra work is needed to recover them. The method is useful for a different version of this task.',
  'hash-map-single-pass': 'A hash map from value to index gives one pass with a cheap lookup per element. It keeps the original indices, so the answer needs no recovery step. This is the method the visualizer runs.',
  'chosen-strategy': 'The single-pass hash map is chosen because it returns indices in one scan and keeps the work near linear. Each element is checked against the map before it is stored. The rest of the scenes follow this strategy.',
  'edge-minimum-length': 'The smallest valid array has two values. If they sum to the target, the answer is the pair of indices 0 and 1. The same single pass handles this case without a special branch.',
  'edge-equal-values': 'Two equal values at different positions can form a pair. The map stores the first copy, so the second copy finds it as its partner. The indices returned are different even though the values match.',
  'edge-index-reuse': 'A value cannot pair with its own position. Here 4 would need another 4 to reach 8, and only one copy exists. Because the map is checked before storing, the answer is none.',
  'edge-zero-negative': 'Zero and negative values need no special handling. A negative value needs a positive partner, and zero pairs with zero when the target is zero. The map treats every integer as an ordinary key.',
  'edge-no-pair': 'When no two values add up to the target, the scan finishes without a match. The answer is none, and every element has been stored and checked. The visualizer shows this as the final step.',
  'edge-late-pair': 'The matching pair can sit near the end of the array. The scan keeps going until the second element of the pair is reached. Early values stay in the map until then.',
  'edge-answer-order': 'The returned pair lists the earlier index first. The earlier index comes from the map, and the current index is the later one. Swapping the order does not change which positions are correct.',
  'edge-rejected-input': 'An array with fewer than two values cannot form a pair. The input check rejects it before the trace starts, so no scene step runs for that case.',
}

// Trace beats for an implementation scene: the frames of its phase for this run.
function traceBeats(scene, run) {
  const phase = TRACE_SCENE_PHASES[scene.id]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
  if (scene.id === 'pair-found') return [{ title: scene.title, narration: 'No two values reached the target in this input, so no pair is found. The scan finishes without this step, and the answer is none.' }]
  return [{ title: scene.title, narration: scene.title }]
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (TRACE_SCENE_PHASES[scene.id]) return traceBeats(scene, run)
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
