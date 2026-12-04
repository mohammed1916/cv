// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
// Each entry lists the expected answer in a comment so the test can check the narration against the trace.
export const edgeExamples = {
  lone: { nums: [6], key: 6, k: 0 }, // answer [0]
  radiusZero: { nums: [2, 7, 2, 3, 2], key: 2, k: 0 }, // answer [0, 2, 4]
  wideRadius: { nums: [1, 8, 4, 6], key: 4, k: 4 }, // answer [0, 1, 2, 3]
  clampedEnds: { nums: [3, 3, 0, 0, 1, 0], key: 3, k: 2 }, // answer [0, 1, 2, 3]
  gapOutside: { nums: [0, 0, 0, 5, 0, 0, 0, 0, 5], key: 5, k: 1 }, // answer [2, 3, 4, 7, 8]
  overlap: { nums: [4, 1, 4, 1, 1, 4], key: 4, k: 1 }, // answer [0, 1, 2, 3, 4, 5]
}

// The trace phase each implementation scene draws its beats from.
const IMPLEMENTATION_PHASE = {
  'init-marked': 'start',
  'mark-key-windows': 'mark',
  'return-marked': 'done',
}

const WHY = {
  start: 'Nothing is marked yet, so every flag begins as false.',
  mark: 'A key at index j vouches for every index from j minus k to j plus k, clipped to the array ends.',
  done: 'Reading the flags from left to right gives the answer already in increasing order.',
}

const TEXT = {
  'input-output': 'The input is an array of integers, a key value, and a distance k. The output is every index i such that some index j holds the key and the absolute difference between i and j is at most k. The indices are returned in increasing order.',
  'expected-answer': 'The answer is the list of indices that lie within distance k of at least one key position. Each index appears once, so the list has no repeats.',
  'rule-distance': 'The distance is measured between indices, not between values. Both ends are included, so a key at index j covers the indices j minus k through j plus k. A key covers its own index because the distance to itself is zero.',
  'edge-key-absent': 'The key must appear somewhere in the array. If it does not, the visualizer rejects the input before any step runs, because no index can be within distance k of a key that never occurs.',
  'edge-empty-rejected': 'The array needs at least one value. An empty array is rejected by the input check, so there is no key position to start from.',
  'key-vouches': 'Think of each key position as a witness. It vouches for a block of neighbours on each side, and an index is in the answer when at least one witness covers it.',
  'window-bounds': 'The covered block is clipped at both ends of the array. A key near the left edge covers fewer indices on its left, and a key near the right edge covers fewer on its right.',
  'final-scan-sorted': 'Marking can happen in any order, because the marks are only flags. A final left-to-right scan over the flags produces the indices already sorted, so no sort is needed.',
  'pairwise-check': 'One direct method checks every index against every key position. It is correct, because each pair is tested, but it repeats many comparisons when the array and the key count are both large.',
  'nearest-key-distance': 'Another method measures, for each index, the distance to the nearest key on either side. That needs careful bookkeeping of the nearest keys, and it is harder to follow than marking blocks.',
  'mark-windows': 'The third method marks the block around each key, then reads the flags once. It follows the statement rule directly, and each key is handled by one short loop.',
  'chosen-strategy': 'Mark the block around each key, then read the flags in order. This matches the rule directly, and the trace shows each key and its block.',
}

const EDGE = {
  'rule-distance': 'The distance rule includes both ends of the block. The flags show the block for each key, and the same index can be covered more than once.',
  'edge-lone-value': 'The array has one value, and it is the key. Its block is just index zero, so the answer is that single index.',
  'edge-radius-zero': 'With k equal to zero, each key covers only its own index. The answer is exactly the key positions, and nothing else is marked.',
  'edge-wide-radius': 'When k is at least the array length, every key covers the whole array. Any single key is enough to mark every index.',
  'edge-clamped-ends': 'Blocks near the ends are clipped to the array. The left key covers indices from zero, and nothing before zero is considered.',
  'edge-gap-outside': 'Indices farther than k from every key are not marked. The gap between the two key groups stays unmarked.',
  'edge-overlapping-windows': 'Neighbouring keys can cover overlapping blocks. Marking a flag twice is harmless, and the answer lists each index only once.',
  'edge-key-absent': 'When the key is missing from the array, no block is ever marked. The input check rejects this case first, so the walk never starts.',
  'edge-empty-rejected': 'An empty array has no key position, and the input check rejects it before the walk starts. The visualizer needs at least one value.',
}

// Trace beats for the implementation scenes: one beat per frame of the matching phase.
function traceBeats(scene, run) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (frames.length) {
    return frames.map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`.trim(), step }))
  }
  return [{ title: scene.title, narration: WHY[phase] }]
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASE[scene.id]) return traceBeats(scene, run)
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
