// Pure narration for the guided story. No JSX: the scene component and the tests both import this file.

// Edge-case inputs, authored for this guide. Each key is the id of a requirement or edge scene.
export const EDGE_INPUTS = {
  'insufficient-room': { arr: [3, 8, 3], m: 2, k: 2 },
  'length-one-pattern': { arr: [6, 6, 6, 2], m: 1, k: 3 },
  'one-mismatch-breaks-run': { arr: [4, 7, 4, 7, 4, 8, 4, 7], m: 2, k: 3 },
  'k-equals-one': { arr: [9, 4], m: 2, k: 1 },
  'exact-fit': { arr: [1, 3, 1, 3], m: 2, k: 2 },
  'pattern-must-be-contiguous': { arr: [1, 2, 9, 1, 2, 5], m: 2, k: 2 },
  'run-target': { arr: [7, 7, 7, 7, 7], m: 1, k: 4 },
  'last-comparison-index': { arr: [5, 1, 5, 1], m: 2, k: 2 },
}

// Phase ids produced by algorithm.js buildTrace, with the reason each one happens.
const PHASE_WHY = {
  start: 'The target run is (k - 1) times m, because the first block is free and every further copy adds m matching positions.',
  compare: 'A match at position i means arr[i] equals arr[i + m], so the pattern continues one more step.',
  found: 'Reaching the target run means the blocks line up back to back, so the answer is true.',
  done: 'Every path ends here with one boolean for the whole array.',
}

const describe = input => `arr = [${input.arr.join(', ')}], m = ${input.m}, k = ${input.k}`

const SCENE_SENTENCES = {
  'input-output': run => [
    `The input is ${describe(run.input)}.`,
    'The answer is true if some block of length m appears k times in a row, and false otherwise.',
    'Blocks must sit back to back, with no gaps between copies.',
  ],
  'expected-answer': run => [
    `For this input the answer is ${run.result ? 'true' : 'false'}.`,
    'A yes needs a long enough stretch where each value matches the value m places later.',
  ],
  'insufficient-room': () => [
    'If m times k is larger than the array length, k copies of the block cannot fit.',
    'The check happens before any comparison, so the answer is false straight away.',
  ],
  'length-one-pattern': () => [
    'A pattern of length one is a single value repeated, such as 6, 6, 6.',
    'Each comparison looks at a neighbour, so a run of k equal values is enough.',
  ],
  'one-mismatch-breaks-run': () => [
    'Almost matching is not enough: one unequal pair resets the count of matches to zero.',
    'The run must be unbroken from start to finish, so a single mismatch can cost the whole block.',
  ],
  'k-equals-one': () => [
    'When k is 1 a single block is all that is needed, so no comparisons are required.',
    'The answer is true whenever the array has at least m values.',
  ],
  'exact-fit': () => [
    'The array length can equal m times k exactly, leaving no spare positions.',
    'The check uses "greater than", so an exact fit is still allowed.',
  ],
  'pattern-must-be-contiguous': () => [
    'Two copies of a pattern separated by other values do not count.',
    'Every comparison must hold for consecutive positions, so the copies have to be adjacent.',
  ],
  'run-target': () => [
    'Here m is 1 and k is 4, so three matches in a row are needed.',
    'Each equal neighbour adds one to the run, and the answer becomes true when the run hits three.',
  ],
  'last-comparison-index': () => [
    'The loop stops when i + m reaches the array length, so the last comparison is at index length minus m minus one.',
    'Going further would read past the end of the array.',
  ],
  'shift-by-m': () => [
    'Shift the whole array right by m positions and line the two copies up.',
    'If every value matches its shifted partner, the block repeats with period m.',
  ],
  'run-of-matches': () => [
    'Keep a count of how many positions in a row match their partner m places later.',
    'A mismatch resets the count to zero, and a match adds one.',
  ],
  'overlap-counts': () => [
    'A block repeated k times needs (k - 1) times m matches in a row.',
    'Counting matches therefore tells us about repeated blocks without storing them.',
  ],
  'try-every-start': () => [
    'Try each starting index and check whether a block of length m repeats k times from there.',
    'This is correct, but it re-checks the same comparisons many times.',
  ],
  'compare-blocks-directly': () => [
    'Compare each block with the one that follows it, element by element.',
    'The work is similar to trying every start, so it gives no shortcut.',
  ],
  'count-block-copies': () => [
    'Store each length-m block in a map and count how many copies appear in a row.',
    'This needs extra memory for the blocks, and the blocks have to be compared as whole values.',
  ],
  'chosen-approach': () => [
    'Scan once, counting matches between positions m apart.',
    'When the count reaches (k - 1) times m, stop and answer true; this uses constant extra space.',
  ],
}

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  if (PHASE_WHY[scene.id]) {
    const frames = run.frames.filter(frame => frame.phase === scene.id);
    if (!frames.length) {
      return [{ title: scene.title, narration: `This phase does not run for ${describe(run.input)}. The answer is already known from an earlier check. ${PHASE_WHY[scene.id]}` }];
    }
    return frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_WHY[scene.id]}`, step }));
  }
  const sentences = SCENE_SENTENCES[scene.id];
  if (!sentences) return [{ title: scene.title, narration: scene.title }];
  return [{ title: scene.title, narration: sentences(run).join(' ') }];
}

export const EXAMPLES = [
  { label: 'Exact fit', input: JSON.stringify(EDGE_INPUTS['exact-fit']) },
  { label: 'Too short for two blocks', input: JSON.stringify(EDGE_INPUTS['insufficient-room']) },
  { label: 'One mismatch breaks the run', input: JSON.stringify(EDGE_INPUTS['one-mismatch-breaks-run']) },
  { label: 'Single value run', input: JSON.stringify(EDGE_INPUTS['length-one-pattern']) },
  { label: 'Copies not adjacent', input: JSON.stringify(EDGE_INPUTS['pattern-must-be-contiguous']) },
  { label: 'k equals one', input: JSON.stringify(EDGE_INPUTS['k-equals-one']) },
];
