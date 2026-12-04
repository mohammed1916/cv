// Pure teaching data for the guided story. No JSX here: the scene components live in LearningScenes.jsx.
import { buildTrace } from './algorithm.js'

export const DEFAULT_INPUT = { n: 4, start: 2 }

// Requirement edge cases. Each scene uses its own fixed input and states the answer it must produce.
export const EDGE_CASES = [
  { id: 'edge-single-value', title: 'One value', input: { n: 1, start: 5 }, expected: 5,
    rule: 'With one position the sequence is just start, and folding one number into an empty result returns that number.' },
  { id: 'edge-single-zero', title: 'Single zero', input: { n: 1, start: 0 }, expected: 0,
    rule: 'When start is zero the only value is zero, which is the trivial answer because XOR with zero changes nothing.' },
  { id: 'edge-two-values', title: 'Two values', input: { n: 2, start: 3 }, expected: 6,
    rule: 'With two values the answer is their XOR, so every bit that both values share is cancelled.' },
  { id: 'edge-zero-start-zero-answer', title: 'Zero start, zero answer', input: { n: 4, start: 0 }, expected: 0,
    rule: 'Starting at zero gives the values 0, 2, 4 and 6, and this run XORs to zero even though several values are not zero.' },
  { id: 'edge-even-start', title: 'Even start', input: { n: 6, start: 4 }, expected: 2,
    rule: 'An even start makes every value even, so the lowest bit of the answer is always zero.' },
  { id: 'edge-odd-start-odd-n', title: 'Odd start, odd count', input: { n: 5, start: 7 }, expected: 7,
    rule: 'An odd start makes every value odd, so the lowest bit of the answer equals the parity of n, which is one here.' },
  { id: 'edge-odd-start-even-n', title: 'Odd start, even count', input: { n: 4, start: 1 }, expected: 0,
    rule: 'With an odd start and an even count the odd lowest bits cancel in pairs, and the whole answer is zero here.' },
  { id: 'edge-distinct-values', title: 'No repeated values', input: { n: 3, start: 9 }, expected: 15,
    rule: 'Every value is different because the step is two, so no value repeats to cancel out and the answer must come from the full bit pattern.' },
  { id: 'edge-upper-limit', title: 'Largest allowed input', input: { n: 60, start: 1000 }, expected: 0,
    rule: 'The largest allowed n and start produce sixty even values, and here their XOR happens to be zero, so the running XOR still needs only one number.' },
]

export const EDGE_BY_ID = Object.fromEntries(EDGE_CASES.map(edge => [edge.id, edge]))

// Text scenes: each narration is 2 to 4 full sentences, with the reason before the operation.
const TEXT = {
  'problem-task': 'The task defines n values, where the value at position i, counting from zero, is start plus two times i. It asks for the XOR of all n values as one number. The problem is therefore one fold over a short arithmetic sequence.',
  'problem-input-output': 'The input is a JSON object with integer fields n and start. This visualizer accepts n from 1 to 60 and start from 0 to 1000. The output is one integer, the XOR of every value in the sequence.',
  'intuition-no-array': 'The reason the array is not needed is that each value depends only on its position, so it can be recomputed whenever it is needed. Because of that, the solver can generate start plus two times i inside the loop. Only one number, the running result, has to survive from one step to the next.',
  'intuition-xor-cancel': 'XOR has two facts that matter here: a number XOR-ed with itself gives zero, and a number XOR-ed with zero stays the same. The reason this matters is that the answer depends only on which bits survive after pairs cancel. So a single accumulator that starts at zero can absorb every value in turn.',
  'intuition-order-free': 'XOR is commutative and associative, so the grouping and order of the terms do not change the final result. The reason this matters is that the solver may fold each value in the moment it is produced. Therefore it never needs to sort, store, or revisit the values.',
  'alt-build-array': 'Build the whole array of n values first, then XOR every element with a second loop. This is correct and easy to read, and it runs in O(n) time with O(n) extra space for the stored array. The stored array is not needed for the answer, so this is the simplest approach that wastes memory.',
  'alt-brute-prefix': 'Recompute the whole prefix XOR from scratch at every position, so position i loops over all earlier values again. The time is O(n squared) and the extra space is O(1). It is slower than needed because each new value could have been folded into the result already computed.',
  'alt-closed-form': 'For an even start, every value is two times a run of consecutive integers, and the XOR of such a run follows a four-step pattern in its last index. This gives O(1) time and O(1) space. It needs careful case handling, and an odd start needs a separate low-bit rule, so it is easy to get wrong.',
  'sel-running-xor': 'The chosen method is the running XOR: generate each value and fold it into one accumulator. It runs in O(n) time with O(1) extra space, and it needs no special case for an odd or even start. The closed form is faster in theory, but the running XOR is the clearer and safer choice for this visualization.',
}

const PHASE_OF = { 'impl-start': 'start', 'impl-value': 'value', 'impl-accumulate': 'accumulate', 'impl-done': 'done' }
const PHASE_SENTENCE = {
  start: 'Zero is the identity for XOR, so it is a safe starting value for the accumulator.',
  value: 'The value depends only on its position, so it is computed directly from start and the index.',
  accumulate: 'XOR keeps each bit that appears an odd number of times across the values so far.',
  done: 'Every position has been folded in, so the running result is the answer.',
}

function edgeBeats(scene, edge) {
  const run = buildTrace(edge.input)
  const narration = `${edge.rule} For n ${edge.input.n} and start ${edge.input.start}, the answer is ${edge.expected}. The running XOR for this input reaches the same value, ${run.result}.`
  return [{ title: scene.title, narration, step: null }]
}

function implBeats(scene, run) {
  const phase = PHASE_OF[scene.id]
  return run.frames.filter(f => f.phase === phase).map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${PHASE_SENTENCE[phase]} The running result is ${frame.snapshot.result}.`,
    step: frame,
  }))
}

export function getLearningSteps({ scene, run }) {
  const base = run ?? buildTrace(DEFAULT_INPUT)
  if (EDGE_BY_ID[scene.id]) return edgeBeats(scene, EDGE_BY_ID[scene.id])
  if (PHASE_OF[scene.id]) return implBeats(scene, base)
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id], step: null }]
  return []
}
