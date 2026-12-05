// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
// Each answer is listed in a comment; the test checks these against the trace.
export const edgeExamples = {
  single: [5], // answer [1]
  zeros: [0, 0, 0], // answer [1, 1, 1]
  zeroGap: [0, 4, 0], // answer [2, 1, 1]
  identical: [6, 6, 6, 6], // answer [1, 1, 1, 1]
  farBit: [0, 0, 0, 8], // answer [4, 3, 2, 1]
  nearestRepeat: [2, 1, 2, 1], // answer [2, 2, 2, 1]
}

// Each edge-case scene shows one of the examples above. Two scenes share an example, on purpose.
export const edgeSceneExample = {
  'edge-single-value': 'single',
  'edge-all-zero': 'zeros',
  'edge-zero-between': 'zeroGap',
  'edge-zero-tail': 'zeroGap',
  'edge-identical': 'identical',
  'edge-far-bit': 'farBit',
  'edge-repeated-bit': 'nearestRepeat',
  'edge-largest-bit': 'farBit',
}

// The trace phase each implementation scene draws its beats from.
const IMPLEMENTATION_PHASE = {
  'scan-starts': 'scan',
  'return-answer': 'done',
}

const WHY = {
  scan: 'Walking from the right, the table records the nearest index of each bit seen so far. The furthest entry in that table is the last index the shortest window must reach.',
  done: 'Every start now has its length, so the answer array is complete. Each entry was written by one scan step above.',
}

const TEXT = {
  'input-output': 'The input is an array nums of 1 to 10 integers, each from 0 to 15. The output has one length for each start index, in the same order as the array. Each length is the size of the shortest subarray that starts there and reaches the largest OR that any subarray starting there can reach.',
  'expected-answer': 'For a start i, the largest reachable OR is the OR of everything from i to the end. The answer for i is the length of the shortest prefix of that suffix which already gives this OR. The answer array is therefore determined by the suffix ORs alone.',
  'or-grows': 'Extending a subarray to the right can only add bits, so its OR never drops. The largest OR for a start is reached at the far end of the array. The shortest window achieving it stops as soon as its OR matches that value.',
  'suffix-or': 'The OR of nums[i..end] is the largest OR of any subarray starting at i. Every later element can only add bits. Reaching that full OR is the goal for each start.',
  'nearest-bit': 'For each bit, the nearest index at or after i that sets the bit is enough to know where that bit is found. Keeping one nearest index per bit avoids rescanning the array for every start.',
  'farthest-needed': 'The window from i must include the nearest index of every bit that appears in the suffix. Its right end is therefore the furthest of those nearest indices. The window length is that end minus i plus one.',
  'try-every-end': 'One direct method tries every end j for every start i and keeps the first j whose OR matches the suffix OR. It is correct, but each start can scan the whole array and recompute ORs many times.',
  'recompute-or': 'Recomputing the OR of each window from scratch repeats the same bit work for overlapping windows. The cost is then quadratic in the length of the array, which is too slow to be the main idea.',
  'bit-table': 'Keeping one nearest index per bit turns each start into a short table lookup over the bits. The work is about the length times the number of bits, which is tiny here.',
  'chosen-strategy': 'Scan from right to left, update the nearest index of each bit, and take the furthest of those indices. This needs one pass with a constant table of four bits.',
}

const EDGE = {
  'edge-single-value': 'A single value is its own window. The only start is index 0, and the only subarray is that value, so its length is 1.',
  'edge-all-zero': 'Zeros add no bits, so the largest OR from every start is 0. The shortest window with OR 0 is the single element itself.',
  'edge-zero-between': 'The zero at index 0 must reach the 4 at index 1 to gain bit 2, so its length is 2. The zeros on either side only need their own singleton windows.',
  'edge-zero-tail': 'A trailing zero has nothing to its right that adds bits, so its window is just itself. The start at index 0 still has to reach index 1 for the bit of 4.',
  'edge-identical': 'Every element has the same bits, so each start already reaches the full OR in its first element. Every answer is therefore 1.',
  'edge-far-bit': 'The 8 at the far right is the only element with bit 3. Each earlier start must extend until it reaches that element, so the lengths shrink one by one.',
  'edge-repeated-bit': 'Each bit appears more than once here: bit 1 is set at indices 0 and 2, and bit 0 at indices 1 and 3. A start only needs the nearest occurrence of each bit it still lacks, and that nearest occurrence sets the length.',
  'edge-largest-bit': 'The value 8 uses bit 3, which is the highest bit a value from 0 to 15 can use. It behaves like any other bit, and the window must still reach its nearest occurrence.',
}

// Explanation for each edge scene, with the answer computed from the trace so the narration cannot disagree with the run.
function edgeNarration(id) {
  const nums = edgeExamples[edgeSceneExample[id]];
  const answer = buildTrace({ nums }).result.join(', ');
  return `${EDGE[id]} For the example ${JSON.stringify(nums)}, the answers are ${answer}.`;
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id];
  if (phase) {
    if (!run) return [];
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`, step }));
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: edgeNarration(scene.id) }];
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }];
}
