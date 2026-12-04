// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example here is authored for this visualizer: each one is a permutation chosen by hand and encoded
// with adjacent XORs. None is copied from a problem statement.

// Each edge case teaches one property; the value is the encoded array the scene shows.
export const edgeExamples = {
  shortest: [2, 1],          // perm [1, 3, 2]
  firstLargest: [2, 3],      // perm [3, 1, 2]
  zeroOdd: [3, 1, 7, 1],     // perm [1, 2, 3, 4, 5]
  descending: [1, 7, 1, 3],  // perm [5, 4, 3, 2, 1]
  largest: [18, 19, 16, 19, 18, 19, 20, 11, 10, 11, 8, 11, 10, 11, 4, 3, 2, 3], // perm of 1 to 19
}

// Frame phase ids from algorithm.js, in order. Each implementation scene shows the frames of one phase.
const LEAD = {
  total: 'Start with the XOR of every integer from 1 to n.',
  odd: 'Walk the odd positions of the encoded array and XOR those values together.',
  first: 'Combine the total and the odd-position XOR to get perm[0].',
  chain: 'Chain each encoded value onto the previous permutation value.',
  done: 'The chain is complete, so the permutation is ready.',
}
const TAIL = {
  total: 'Every permutation of 1 to n has this same total, so it is a fixed starting point.',
  odd: 'Each odd-position value is an XOR of an adjacent pair, so the running XOR covers perm[1] through perm[n-1].',
  first: 'Because the pairs cancel, the total with the odd-position XOR leaves exactly perm[0].',
  chain: 'XOR-ing the previous value with the encoded value recovers the next value exactly.',
  done: 'Every value from 1 to n appears exactly once, which is what the problem requires.',
}

const EDGE_TEXT = {
  'edge-shortest': 'The shortest input has two encoded values, so the permutation has three values. The example [2,1] decodes to [1,3,2] using the same two passes as every other case. No special branch is needed.',
  'edge-first-one': 'The first value of the answer is found from the total and the odd-position XOR, not guessed. In the shortest example the first value happens to be 1. A permutation can start with 1 only when the formula says so.',
  'edge-first-largest': 'The example [2,3] decodes to [3,1,2], so perm[0] can equal n. The formula never assumes the first value is small. The total is 0 and the odd-position XOR is 3, so perm[0] is 3.',
  'edge-zero-odd-xor': 'In [3,1,7,1] the two odd-position values are equal, so their XOR is 0. Then perm[0] is exactly the total, which is 1 for n = 5. The chain then gives [1,2,3,4,5].',
  'edge-descending': 'The example [1,7,1,3] decodes to [5,4,3,2,1]. A decreasing permutation needs no special handling, because each step is only one XOR with an encoded value.',
  'edge-largest': 'The largest input the visualizer accepts has 18 encoded values, so n is 19. The same two passes recover the permutation of 1 to 19, and the trace stays readable at this size. The example answer starts with 19.',
  'edge-even-length': 'An encoded array of odd length cannot come from a permutation of odd length, so the input check rejects it. For example, [1,2,3] has three values, and the parser stops before any step runs.',
  'edge-value-range': 'Encoded values must be integers from 1 to 31 in this visualizer. A value such as 32 is outside that range, so the input check rejects it before any step runs.',
}

const TEXT = {
  'problem-input-output': 'The input is an even-length array of encoded values, each from 1 to 31. The output is the hidden permutation of 1 to n, where n is the array length plus one.',
  'problem-expected-answer': 'Each encoded value says how two neighbouring permutation values combine. For the example, the answer is the one permutation consistent with every encoded value.',
  'intuition-xor-cancels': 'XOR is its own inverse, so a value XOR-ed with itself leaves 0. Adjacent XORs in a chain therefore cancel the values that appear twice. What remains is the value at the ends.',
  'intuition-odd-positions': 'Taking the encoded values at odd positions pairs the values perm[1] through perm[n-1] into disjoint pairs. Their XOR is the XOR of all those values, and perm[0] is left out.',
  'intuition-total-first': 'The XOR of 1 to n is fixed, so XOR-ing it with the odd-position XOR removes perm[1] through perm[n-1] and leaves perm[0].',
  'alternatives-try-each-start': 'Try every possible value for perm[0] from 1 to n, decode the whole array, and check that the result is a permutation. This is correct, but each try costs O(n), so the total is O(n^2).',
  'alternatives-decode-from-end': 'The same idea works from the other end: XOR the even-position encoded values with the total to get perm[n-1], then decode backward. It is equally correct and also runs in O(n).',
  'alternatives-backtracking': 'Place values one position at a time, trying each unused value that matches the encoded constraint, and undo the choice when it fails. This can take exponential time in the worst case.',
  'selection-chosen-strategy': 'Use the total XOR and the odd-position XOR to find perm[0] in one pass, then decode the rest in one pass. This is O(n) time and O(1) extra space.',
}

const SCENE_TEXT = { ...TEXT, ...Object.fromEntries(Object.entries(EDGE_TEXT).map(([id, text]) => [id, text])) }

// Beat for a text-only scene: one beat with the narration for that scene.
function textBeat(scene, text) {
  return [{ title: scene.title, narration: text ?? scene.title }]
}

// Beats for one implementation scene: one beat per trace frame of that phase, with the frame as its step.
function implementationBeats(scene, run) {
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  return frames.map(frame => ({
    title: scene.title,
    narration: `${LEAD[frame.phase] ?? ''} ${frame.message} ${TAIL[frame.phase] ?? ''}`.trim(),
    step: frame,
  }))
}

// Narration for a scene with a stage-level text; the requirement edge scenes read their own example text.
export function getLearningSteps({ scene, run }) {
  if (['total', 'odd', 'first', 'chain', 'done'].includes(scene.id)) return implementationBeats(scene, run)
  if (scene.id === 'problem-expected-answer' && run) {
    return textBeat(scene, `${TEXT['problem-expected-answer']} For this input the answer is [${run.result.join(', ')}].`)
  }
  return textBeat(scene, SCENE_TEXT[scene.id])
}
