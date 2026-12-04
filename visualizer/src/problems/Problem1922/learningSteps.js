// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching lengths. They are chosen for the teaching point of each edge scene, not copied from a statement.
export const edgeExamples = {
  minimum: 1,
  twoPositions: 2,
  odd: 3,
  equal: 6,
  modulus: 33,
  largest: 40,
}

const ANSWER = n => buildTrace({ n }).result

// Each edge scene is a single beat built from its authored length.
const EDGE = {
  'edge-minimum': n => [
    `A length of ${n} means one digit, at index 0, which is an even index.`,
    `It can be any of the five even digits 0, 2, 4, 6 and 8, so the answer is 5.`,
  ],
  'edge-two-positions': n => [
    `A length of ${n} gives one even index (0) and one odd index (1).`,
    `The even index has 5 choices and the odd index has 4, so the answer is 5 x 4 = 20.`,
  ],
  'edge-odd-length': n => [
    `A length of ${n} gives indices 0 and 2 as even positions and index 1 as the only odd position.`,
    `The two even positions contribute 5 x 5 and the odd position contributes 4, so the answer is 5 x 4 x 5 = 100.`,
  ],
  'edge-equal-parity': n => [
    `A length of ${n} gives ${n / 2} even indices and ${n / 2} odd indices, so the two counts are equal.`,
    `The answer is 5 to the power ${n / 2} times 4 to the power ${n / 2}, which is ${ANSWER(n)}.`,
  ],
  'edge-modulus': n => [
    `A length of ${n} gives 17 even indices, so 5 to the power 17 is already larger than 1000000007.`,
    `Every multiplication is reduced modulo 1000000007, and the answer is ${ANSWER(n)}.`,
  ],
  'edge-largest': n => [
    `The visualizer's largest supported length is ${n}, so each power has 20 factors.`,
    `The exponents are 20 and 20, and the reduced answer is ${ANSWER(n)}.`,
  ],
  'edge-zero-rejected': () => [
    `A length of 0 has no digits, so there is no string to count.`,
    `The input check rejects 0 before any step runs.`,
  ],
  'edge-above-cap': () => [
    `A length of 41 is above the visualization cap of 40, so the bits would not fit on screen.`,
    `The input check rejects 41 before any step runs.`,
  ],
}

const TEXT = {
  'input-output': run => run
    ? [`The input is a length n, and the visualizer accepts integers from 1 to 40.`, `For n = ${run.input.n}, the answer is ${run.result}, counted modulo 1000000007.`]
    : ['The input is a length n, and the answer is the number of valid digit strings of that length.', 'The count is reported modulo 1000000007.'],
  'expected-answer': run => run
    ? [`For this run, the expected answer is ${run.result}.`, `It is the count of length-${run.input.n} strings, reduced modulo 1000000007.`]
    : ['The expected answer is one number: the count of valid strings.', 'It is reduced modulo 1000000007 before it is returned.'],
  'positions-alternate': () => [
    `Index 0, index 2, index 4 and so on are even positions, and they take one of five even digits.`,
    `Index 1, index 3, index 5 and so on are odd positions, and they take one of four prime digits.`,
  ],
  'independent-choices': () => [
    `Each position is chosen without looking at the others, so the counts multiply.`,
    `That makes the answer 5 to the power of the even-position count, times 4 to the power of the odd-position count.`,
  ],
  'repeated-squaring': () => [
    `Raising to a power by squaring uses about log2(n) multiplications, which is fast even for large n.`,
    `Each bit of the exponent decides whether the current square is multiplied into the result.`,
  ],
  'enumerate': () => [
    `Listing every valid string would multiply the choices one position at a time.`,
    `That is correct for small n, but the number of strings grows exponentially, so it is too slow for large lengths.`,
  ],
  'position-dp': () => [
    `A dynamic program could track how many strings end at each position, using two states for parity.`,
    `It runs in linear time, but it still does work for every position, while the power formula needs only the two exponents.`,
  ],
  'fast-power': () => [
    `Because the two choice counts never change, only the exponents matter, and repeated squaring computes each power in logarithmic time.`,
    `Combining the two powers with one final modular product gives the answer.`,
  ],
  'chosen-strategy': () => [
    `Count the even and odd positions, raise 5 and 4 to those counts with fast exponentiation, then multiply.`,
    `Every step works modulo 1000000007, so the intermediate numbers stay small.`,
  ],
}

// Trace phases are even, odd and done. Each implementation scene draws its beats from frames of that phase.
const PHASE_NOTE = {
  even: 'This part of the product raises 5 to the number of even-indexed positions.',
  odd: 'This part of the product raises 4 to the number of odd-indexed positions.',
  done: 'The final answer is the product of the two powers, reduced modulo 1000000007.',
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE[id]) {
    const n = edgeLength(id)
    return [{ title: scene.title, narration: EDGE[id](n).join(' ') }]
  }
  if (PHASE_NOTE[id]) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === id)
      .map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[id]}`, step }))
  }
  const text = TEXT[id]
  if (!text) return [{ title: scene.title, narration: scene.title }]
  return [{ title: scene.title, narration: text(run).join(' ') }]
}

// Maps each edge scene to its authored length. Scenes for rejected inputs use a value outside the domain.
function edgeLength(id) {
  switch (id) {
    case 'edge-minimum': return edgeExamples.minimum
    case 'edge-two-positions': return edgeExamples.twoPositions
    case 'edge-odd-length': return edgeExamples.odd
    case 'edge-equal-parity': return edgeExamples.equal
    case 'edge-modulus': return edgeExamples.modulus
    case 'edge-largest': return edgeExamples.largest
    case 'edge-zero-rejected': return 0
    case 'edge-above-cap': return 41
    default: return undefined
  }
}
