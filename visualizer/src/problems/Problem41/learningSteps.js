// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  onlyOne: [1],
  singleOther: [6],
  noPositives: [-4, 0, -1],
  fullRange: [3, 1, 2],
  duplicates: [2, 2, 1, 1],
  tooLarge: [9, 7, 8],
  gapMiddle: [5, 1, 4, 2],
}

// Expected answers for the examples above, checked by the node tests against a brute-force oracle.
export const edgeAnswers = {
  onlyOne: 2,
  singleOther: 1,
  noPositives: 1,
  fullRange: 4,
  duplicates: 3,
  tooLarge: 1,
  gapMiddle: 3,
}

// Which authored example each edge scene draws.
export const EDGE_SCENES = {
  'edge-only-one': 'onlyOne',
  'edge-single-other': 'singleOther',
  'edge-no-positives': 'noPositives',
  'edge-full-range': 'fullRange',
  'edge-duplicates': 'duplicates',
  'edge-too-large': 'tooLarge',
  'edge-gap-middle': 'gapMiddle',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'impl-start': ['init'],
  'impl-visit': ['place'],
  'impl-check': ['check'],
  'impl-swap': ['swap', 'swapped'],
  'impl-scan': ['scan'],
  'impl-found': ['found'],
  'impl-done': ['done'],
}

const TEXT = {
  'input-output': 'The input is a JSON array of integers. The output is the smallest positive integer that does not appear in it. Zero, negative values and very large values may be present.',
  'expected-answer': 'The answer is always one of 1, 2 and so on up to n + 1, where n is the length of the array. The picture shows the current array and the answer the run reaches.',
  'req-home-slot': 'A value v between 1 and n has a home slot at index v - 1. Values outside 1..n have no home slot and are never moved. The answer is the first home slot that does not end up holding its own value.',
  'edge-only-one': 'An array holding just the value 1 fills its only home slot. Every slot is correct, so the answer is n + 1, which is 2.',
  'edge-single-other': 'An array of one value that is not 1 leaves slot 1 empty. The value 6 has no home slot in an array of length one. The answer is 1.',
  'edge-no-positives': 'Zero and negative values are never candidates. None of them can be moved, so slot 1 stays wrong. The answer is 1.',
  'edge-full-range': 'When the array holds exactly 1 to n in some order, the swaps put every value home. The scan finds no mismatch, so the answer is n + 1.',
  'edge-duplicates': 'A repeated value can be placed only once. The second copy sees its home already filled and stops, which prevents an endless swap. The slot it leaves behind marks the answer.',
  'edge-too-large': 'Values larger than n can never be the answer, because some number from 1 to n + 1 must be missing first. They stay where they are. Here slot 1 is empty, so the answer is 1.',
  'edge-gap-middle': 'The missing value may sit in the middle of the range. Here 1, 2 and 4 find their homes, and 5 is too large for an array of four. Slot 3 is the first wrong slot, so the answer is 3.',
  'intuition-answer-range': 'An array of n values can fill at most the n slots 1 to n. So the answer is at most n + 1. Only values from 1 to n can affect it.',
  'intuition-array-as-hash': 'The array itself can act as a table of seen values. If value v is present, slot v - 1 can remember it by holding v. This needs no memory beyond the array.',
  'intuition-swap-home': 'Swapping a value into its home slot settles that value for good. The value that comes back is then checked in turn. Each swap settles at least one value, so the total number of swaps is at most n.',
  'alt-sort': 'Sort the array, then walk upward counting 1, 2, 3 until a number is skipped. This is simple and correct. Sorting costs O(n log n) time, which is more than needed.',
  'alt-set': 'Put every value into a set, then test 1, 2, 3 in order until one is missing. This runs in O(n) time. The set uses O(n) extra memory, which the constant-space goal forbids.',
  'alt-cyclic': 'Place each value from 1 to n at its home index by swapping, then scan for the first slot that is wrong. This runs in O(n) time. It reuses the array, so the extra memory is O(1).',
  'chosen-strategy': 'The cyclic placement method is chosen. It meets both goals: linear time and constant extra memory. The rest of the story follows its two loops, placement first and the scan second.',
}

// Narration for a trace beat: the reason first, then the effect the frame records.
function narrate(frame) {
  return `${frame.why ?? ''} ${frame.message}`.trim()
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: narrate(frame), frame }))
    return [{ title: scene.title, narration: `The current input never reaches this step, so it is skipped. The next scene continues the same trace.` }]
  }
  const beat = { title: scene.title, narration: TEXT[scene.id] ?? scene.title }
  if (EDGE_SCENES[scene.id]) beat.example = EDGE_SCENES[scene.id]
  return [beat]
}
