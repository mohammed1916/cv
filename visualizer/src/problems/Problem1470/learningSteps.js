import { buildTrace } from './algorithm.js'

// Fixed inputs for the requirement scenes. Each `answer` is the result the scene states; the tests check it.
const SIZE = 500
export const EDGE_CASES = {
  'single-pair': { input: { nums: [5, 6], n: 1 }, answer: [5, 6] },
  'maximum-size': {
    input: { nums: [...Array.from({ length: SIZE }, (_, i) => i + 1), ...Array.from({ length: SIZE }, (_, i) => SIZE + 1 + i)], n: SIZE },
    answer: Array.from({ length: 2 * SIZE }, (_, j) => (j % 2 === 0 ? j / 2 + 1 : SIZE + 1 + (j - 1) / 2)),
  },
  'value-limits': { input: { nums: [1000, 1, 500, 1], n: 2 }, answer: [1000, 500, 1, 1] },
  'repeated-values': { input: { nums: [7, 7, 7, 7], n: 2 }, answer: [7, 7, 7, 7] },
  'same-values-both-halves': { input: { nums: [1, 2, 1, 2], n: 2 }, answer: [1, 1, 2, 2] },
  'halves-keep-order': { input: { nums: [9, 1, 8, 2, 7, 3], n: 3 }, answer: [9, 2, 1, 7, 8, 3] },
  'sorted-halves': { input: { nums: [1, 2, 3, 4, 5, 6], n: 3 }, answer: [1, 4, 2, 5, 3, 6] },
  'descending-halves': { input: { nums: [6, 5, 4, 3, 2, 1], n: 3 }, answer: [6, 3, 5, 2, 4, 1] },
}

// Narration for every text scene. Each entry is 2 to 4 full sentences.
export const TEXT = {
  'input-output': 'The input is an object with a list called nums and an integer n. The list holds 2n values, where the first n form the first half and the rest form the second half. The output is a new list of the same length with the two halves interleaved.',
  'expected-order': 'The output alternates between the halves, starting with the first value of the first half. Position 0 takes the first half value, position 1 takes the first value of the second half, and so on. So position j holds a first-half value when j is even and a second-half value when j is odd.',
  'single-pair': 'With n equal to 1, each half holds one value, so the whole input is a single pair. For the fixed example [5, 6] the answer is [5, 6]. The loop runs once and the output matches the input, which is the trivial answer.',
  'maximum-size': 'The largest allowed n is 500, which gives 1000 values in total. The loop runs 500 rounds and each round adds two values, so the output has 1000 values. The fixed example uses first-half values 1 to 500 and second-half values 501 to 1000, so the output runs 1, 501, 2, 502 and so on.',
  'value-limits': 'Values can be as small as 1 and as large as 1000, and the method treats both the same way. For the fixed example [1000, 1, 500, 1] with n equal to 2, the answer is [1000, 500, 1, 1]. Each value is copied as it is, so the extreme values need no special handling.',
  'repeated-values': 'Repeated values are placed by position, not by their value. For the fixed example [7, 7, 7, 7] with n equal to 2, the answer is [7, 7, 7, 7]. The output looks like the input only because every value is the same, and the solver still reads each index.',
  'same-values-both-halves': 'Equal values in the two halves are still paired by position. For the fixed example [1, 2, 1, 2] with n equal to 2, the answer is [1, 1, 2, 2]. The first 1 comes from position 0 and the second 1 from position 2, and the output keeps that order.',
  'halves-keep-order': 'The order inside each half is kept, even when the values go up and down. For the fixed example [9, 1, 8, 2, 7, 3] with n equal to 3, the answer is [9, 2, 1, 7, 8, 3]. The first half contributes 9, 1, 8 in that order and the second half contributes 2, 7, 3 in that order.',
  'sorted-halves': 'Sorted halves are not sorted in the output, because the rule is interleaving rather than sorting. For the fixed example [1, 2, 3, 4, 5, 6] with n equal to 3, the answer is [1, 4, 2, 5, 3, 6]. The values rise inside each half, but the output jumps between the halves at every step.',
  'descending-halves': 'Descending halves are interleaved the same way as any other input. For the fixed example [6, 5, 4, 3, 2, 1] with n equal to 3, the answer is [6, 3, 5, 2, 4, 1]. Each pair still takes one value from each half at the same offset.',
  'intuition-pairing': 'Every pair in the answer uses one value from the first half and the value at the same offset in the second half. Knowing this, the loop can read index i from the first half and index n plus i from the second half in the same round. That is why one counter is enough.',
  'intuition-ordered-reads': 'Both halves are read from left to right, one index per round, so each half keeps its original order. Each round writes exactly two new output slots and no slot is written twice. Because the output is built as the loop runs, no sort or search is needed.',
  'intuition-positions': 'The method looks at positions and never searches for values, so repeated numbers cannot mislead it. Each output slot is decided by its index, which the input layout fixes. This is why equal values in both halves still land in the right slots.',
  'alt-brute-force': 'A direct approach takes the front value of each half with shift and pushes both onto the result, repeating until both halves are empty. Each shift moves the rest of the array, so a round costs time proportional to the remaining length. The total is O(n^2) time, which is slower than needed, although the steps are easy to state.',
  'alt-index-walk': 'The index walk reads index i from the first half and index n plus i from the second half, and writes both values in each round. It costs O(n) time and O(n) space for the output, and each input value is read exactly once. It is the simplest linear approach and the one this visualization follows.',
  'alt-packing': 'An in-place variant stores two values in one array slot by using the spare room above 1000, then unpacks them in a second pass. It uses O(n) time and O(1) extra space, which is its appeal. It is harder to read and depends on the value limit, so it is more fragile than the index walk.',
  'chosen-approach': 'The index walk is the choice because it finishes in one linear pass with simple index arithmetic. The position rule is easy to check by eye against the output. The shift-based version is only useful as a reference for very small inputs.',
}

// The explanation spoken for each implementation beat, keyed by the trace phase it draws from.
const STEP_SCENES = {
  'split-halves': { phases: ['start'], why: 'The boundary n splits the input into two halves before any value moves.' },
  'take-x': { phases: ['take-x'], why: 'Round i copies the value at index i of the first half, so the first half is read in order.' },
  'take-y': { phases: ['take-y'], why: 'The matching value at index n plus i comes next, which completes the pair for this round.' },
  finish: { phases: ['done'], why: 'The result list is complete, so the solver returns it without more work.' },
}
export const STEP_PHASES = Object.fromEntries(Object.entries(STEP_SCENES).map(([id, scene]) => [id, scene.phases]))

// Pure data: no JSX here. The component in LearningScenes.jsx draws each beat.
export function getLearningSteps({ scene, run }) {
  if (EDGE_CASES[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id], example: EDGE_CASES[scene.id].input }];
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id] }];
  const stepScene = STEP_SCENES[scene.id];
  if (stepScene) {
    const frames = run ? run.frames.filter(frame => stepScene.phases.includes(frame.phase)) : [];
    return frames.map(frame => ({ title: scene.title, narration: `${frame.message} ${stepScene.why}`, step: frame }));
  }
  return [];
}

export function edgeRun(id) {
  return buildTrace(EDGE_CASES[id].input);
}
