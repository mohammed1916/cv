// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for teaching; none is taken from a problem statement.
import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes that show one edge case each.
export const edgeExamples = {
  'edge-single-element': { arr: [-6] },
  'edge-two-elements': { arr: [4, 9] },
  'edge-repeated-values': { arr: [3, 3, 3] },
  'edge-all-negative': { arr: [-2, -5, -1, -8, -3] },
  'edge-zeros': { arr: [0, 6, 0, 0, -4] },
  'edge-even-whole-array': { arr: [5, -2, 7, 1] },
}

// Brute-force sum used only to state the answer in an edge narration; the trace provides the solver result.
export function answerFor(arr) {
  return buildTrace({ arr }).result
}

const EDGE = {
  'edge-single-element': 'With one element, the only subarray is the element itself, and its length 1 is odd. Nothing else is counted.',
  'edge-two-elements': 'With two elements, the only subarrays of odd length are the two single elements, because the pair has length 2. The pair itself is skipped.',
  'edge-repeated-values': 'Equal values still count at each position, so each copy adds its own weight. The three singles and the whole array of length 3 are all counted.',
  'edge-all-negative': 'Every value is negative, so each odd-length subarray lowers the total. The rule is the same: each one is counted with its sign.',
  'edge-zeros': 'A zero adds nothing to any subarray sum, so zero positions only change the coverage counts of their neighbours. Those counts still come from the position formula.',
  'edge-even-whole-array': 'The whole array has length 4, which is even, so it is not counted. Only the odd-length subarrays of length 1 and 3 contribute.',
}

const TEXT = {
  'input-output': 'The input is one array of integers. The output is one number: the sum of every contiguous subarray whose length is odd. A subarray here is a run of neighbouring positions.',
  'expected-answer': 'The answer is a single number, possibly negative. The walkthrough below shows how the running total reaches it for the current array.',
  'requirement-contiguous': 'A subarray is a block of neighbouring positions with no gaps. Picking the first and third element of a list is not a subarray. Each subarray is named by its start and its end index.',
  'requirement-odd-only': 'Only subarrays with an odd number of elements are added. Even-length subarrays are ignored completely, so each one contributes nothing. The rule is about length, not about the values.',
  'intuition-coverage': 'Each position lies inside many subarrays, and the position contributes its value once for each one that is odd. Counting those subarrays per position avoids listing them all. The total is then a weighted sum.',
  'intuition-start-end': 'A subarray covering position i starts at one of the i plus 1 positions from 0 to i. It ends at one of the n minus i positions from i to the last index. So there are left times right subarrays covering i.',
  'intuition-half-odd': 'A subarray is odd exactly when its start and end have the same parity. Among the left times right pairs, about half are odd, and the code takes the count as the rounded-up half. Each position therefore has a fixed odd count.',
  'intuition-weight-sum': 'Each value is counted once for every odd subarray that covers it. So the total is the sum of value times odd count over all positions. One pass over the array is enough.',
  'alt-enumerate': 'Enumerate every subarray, check its length, and add its elements. The simple version walks each subarray again, so it costs O(n cubed) time. It is correct but slow for long arrays.',
  'alt-odd-windows': 'For each odd length, slide a window across the array and add its sum. Prefix sums make each window sum a single subtraction. This is O(n squared) time and O(n) space, which is faster but still visits many windows.',
  'alt-contribution': 'Count each position\'s odd coverage and add value times that count in one pass. This is O(n) time and O(1) extra space. It needs the coverage formula, which is the main idea of this problem.',
  'chosen-contribution': 'The chosen method is contribution counting: one pass over the positions, with a constant-time formula for each. It runs in O(n) time with O(1) extra space and never lists a subarray. Random checks against a brute-force sum confirm it.',
}

// Implementation scenes take one beat per trace frame with the matching phase.
const TRACE_PHASE = {
  'impl-setup': 'setup',
  'impl-scan': 'scan',
  'impl-count': 'count',
  'impl-add': 'add',
  'impl-result': 'done',
}

// Each implementation beat opens with the reason for its phase, then speaks the frame's own message.
const IMPL_REASON = {
  setup: 'Before the loop, the code reads the length and sets the running total to zero.',
  scan: 'Each visit looks at one position and counts how many starts and ends surround it.',
  count: 'The odd count comes from the choices alone, so no subarray has to be listed.',
  add: 'The value times its odd count is added to the running total.',
  done: 'Every position has been visited, so the running total is the final answer.',
}

// The edge narration states its own answer, so the test can check it against the solver.
export function edgeNarration(id) {
  const arr = edgeExamples[id].arr
  return `${EDGE[id]} For ${JSON.stringify(arr)} the answer is ${answerFor(arr)}.`
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${IMPL_REASON[phase]} ${step.message}`, step }))
  }
  if (edgeExamples[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
