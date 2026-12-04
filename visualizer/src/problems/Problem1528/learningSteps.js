// Pure learning content for Problem 1528. No JSX here: the scene component lives in LearningScenes.jsx.
// Authored example inputs (not taken from any problem statement). Each is a JSON string the parser accepts.
export const EDGE_EXAMPLES = {
  'edge-identity': '{"s":"abcd","indices":[0,1,2,3]}',
  'edge-reverse': '{"s":"quiz","indices":[3,2,1,0]}',
  'edge-single': '{"s":"a","indices":[0]}',
  'edge-repeated': '{"s":"mama","indices":[1,3,0,2]}',
}

// Implementation scenes map one-to-one onto the trace phases in algorithm.js.
const TRACE_SCENES = new Set(['start', 'place', 'done'])

const TEXT = {
  'input-output': run => `The input is a lowercase string s and an array indices of the same length. Each indices[i] says where the letter at position i must land in the answer. The output is the restored string of ${run.input.s.length} letters.`,
  'expected-output': () => 'Every position from 0 to n-1 is filled by exactly one letter. Reading the filled positions from left to right gives the answer. The letters keep their identity, and only their positions change.',
  'req-length': () => 's and indices must have the same length n. Each index belongs to the letter at the same position. A mismatch leaves the pairing undefined, so the parser rejects the input.',
  'req-permutation': () => 'The indices must be a permutation: every value from 0 to n-1 appears exactly once. A repeated value would fill one slot twice, and a missing value would leave a slot empty. The parser checks this before the trace runs.',
  'req-destination': () => 'indices[i] is a destination, not an insertion point. Placing one letter does not shift any other letter. Each letter goes to its own target, no matter where it appears in s.',
  'req-letters': () => 's holds only lowercase letters, with a length from 1 to 12 in this visual. Letters may repeat, and a repeated letter is placed by its index like any other. Uppercase letters are rejected.',
  'edge-identity': () => 'When indices is 0, 1, 2, and so on, every letter already sits at its destination. Each write lands where the letter was read, so the answer equals s. The method still makes one write per letter, but each write stays in place.',
  'edge-reverse': () => 'When indices runs from n-1 down to 0, the first letter goes to the last slot and the last letter goes to the first slot. The loop still reads positions left to right, so each write jumps across the array. For quiz the answer is the reverse of s, which shows that destinations need not be neighbours.',
  'edge-single': () => 'A string of length 1 has one index, and it must be 0. The loop runs once and writes that letter into slot 0. The answer is the same letter.',
  'edge-repeated': () => 'Repeated letters are only values; the index decides where each one goes. In mama with indices 1, 3, 0, 2, both m letters land in slots 0 and 1, and both a letters land in slots 2 and 3. The answer mmaa shows that equal letters are not merged.',
  'intuition-slots': () => 'Start with one empty slot for every letter, numbered by its destination. The slot number is already the answer position, so the slots describe the output before any letter moves. Only the letters still need to be dropped in.',
  'intuition-ask-letter': () => 'Instead of asking each slot which letter belongs there, ask each letter where it goes. indices[i] answers that question directly. One pass over the letters fills every slot exactly once.',
  'intuition-one-pass': () => 'The loop visits each position once and performs one write. Because indices is a permutation, no two writes collide. The total work grows linearly with n.',
  'alt-sort-pairs': () => 'Pair each letter with its index, sort the pairs by index, and read the letters in order. This is correct, but the sort costs O(n log n). The index already is a slot number, so the sort is unnecessary.',
  'alt-search-slot': () => 'For slot k, search indices for the position p where indices[p] equals k, then copy s[p]. This is correct, but each search can scan the whole array. Doing that for every slot costs O(n^2).',
  'alt-direct-write': () => 'Read each letter and write it into the slot its index names. This takes one pass and O(n) extra space for the output array. It is the approach this visual uses.',
  'chosen-direct-write': () => 'The chosen method is direct write: one pass, one write per letter, and no sort. It relies on indices being a permutation, so no slot is overwritten. The cost is O(n) time and O(n) space.',
}

const IMPLEMENTATION_NARRATION = {
  start: frame => [
    frame.message,
    'The output array starts with no letters, so every slot is still empty.',
    'No letter has moved yet; only the destinations are known.',
  ],
  place: (frame, run) => {
    const filled = frame.snapshot.slots.filter(ch => ch !== null).length
    const i = frame.snapshot.i
    return [
      frame.message,
      `indices[${i}] is ${run.input.indices[i]}, so the letter is written at slot ${run.input.indices[i]} rather than at slot ${i}.`,
      `After this write, ${filled} of ${run.input.s.length} slots are filled.`,
    ]
  },
  done: (frame, run) => [
    frame.message,
    `Each of the ${run.input.s.length} letters was written exactly once, so no slot is empty.`,
    `The answer is read from slot 0 to slot ${run.input.s.length - 1}.`,
  ],
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (TRACE_SCENES.has(scene.id)) {
    return (run.frames ?? [])
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: IMPLEMENTATION_NARRATION[scene.id](step, run).join(' '), step }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text(run) }] : []
}
