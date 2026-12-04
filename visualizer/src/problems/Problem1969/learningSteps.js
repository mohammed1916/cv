// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (bit widths only). They are not taken from any problem statement.
export const edgeExamples = {
  oneBit: 1,
  twoBits: 2,
  threeBits: 3,
  fiveBits: 5,
}

const answerFor = p => buildTrace({ p }).result
const PHASE_SCENES = ['pairs', 'power', 'done']

// Requirement edge scenes: one scene per edge case. Each is a fixed example with its own claim.
const EDGE = {
  'edge-one-bit': () => [
    'With p = 1 the only value is 1, so there is no second value to swap with.',
    'The product of the range is 1, which is the answer.',
    'The pair count is 2^0 - 1 = 0.',
  ],
  'edge-first-pair': () => [
    'With p = 2 the values are 1, 2 and 3, so exactly one pair sums to the top value 3: the pair 1 and 2.',
    'Its product is 2, and after the swap the pair is still worth 2, written as 2 and 1.',
    `The answer is 3 × 2 = ${answerFor(2)}.`,
  ],
  'edge-top-fixed': () => [
    'With p = 3 the top value is 7, and its complement would be 0, which is not in the range.',
    'So 7 never gets a partner, and it stays in the product unchanged as the first factor.',
    'The other six values form three pairs that each sum to 7.',
  ],
  'edge-zero-exponent': () => [
    'With p = 1 there are no pairs, so the power step raises the base to exponent 0.',
    'The multiplication loop never runs, so the power is 1 even when the base is 0.',
    `The answer is the top value 1 times 1, which is ${answerFor(1)}.`,
  ],
  'edge-pair-count': () => [
    'With p = 3 the values 1 through 7 form 2^(3-1) - 1 = 3 pairs.',
    'Each pair uses two values, so six values are paired and the top value 7 is left alone.',
    'The exponent in the formula is this pair count, 3.',
  ],
  'edge-modulo': () => [
    'With p = 5 the product of 31 and 30 raised to the 15th power is far larger than the modulus 1000000007.',
    'The power is reduced modulo 1000000007 at each multiplication, so every intermediate value stays small.',
    `The final answer is ${answerFor(5)}.`,
  ],
  'edge-bit-limit': () => [
    'This visualizer accepts p from 1 to 5, so 6 and larger are rejected before any trace is built.',
    'The official problem allows much larger widths, so this is a display limit, not a rule of the problem.',
    'A rejected input shows an error message instead of a trace.',
  ],
  'edge-large-width': () => [
    'The official bound lets p reach 60, where 2^p and the power have far more digits than a JavaScript number holds.',
    'The code therefore uses BigInt for the top value, the pair count and every modular multiplication.',
    'The square-and-multiply loop runs about p times, so a large width is still fast.',
  ],
}

// Text scenes for the problem, intuition, alternatives and selection stages.
const TEXT = {
  'input-output': [
    'The input is one integer p between 1 and 5 for this visualizer, giving the bit width.',
    'The values are then the integers 1 through 2^p - 1, each written in p bits.',
    'The output is the minimum nonzero product of those values after allowed swaps, taken modulo 1000000007.',
  ],
  'expected-answer': [
    'For the current p, the answer is the product shown on the result step.',
    'It is computed exactly with BigInt, then reduced modulo 1000000007.',
    'The output box shows the same number.',
  ],
  'range-rule': [
    'Every value from 1 through 2^p - 1 stays in the array and stays nonzero.',
    'A swap exchanges one bit position between two values, so the bit patterns can change while the count of values stays the same.',
    'The goal is the smallest product, so the swaps should push values toward the extremes of each pair.',
  ],
  'pair-complements': [
    'Within p bits, top minus x is exactly the bitwise complement of x, so each value has one natural partner.',
    'A pair with a fixed sum has the smallest product when its two values are as far apart as possible.',
    'Swaps can move any such pair to top minus one and one, which is that smallest product.',
  ],
  'swap-effect': [
    'A swap exchanges one bit position between two values, so the sum of each pair is unchanged.',
    'Repeated swaps can move the bits until one value is top minus one and the other is one.',
    'The pair product drops from x times (top minus x) to top minus one.',
  ],
  'power-shortcut': [
    'After the pairs are rebalanced, each remaining pair contributes the same factor, top minus one.',
    'Repeating that multiplication 2^(p-1) - 1 times is a power.',
    'Repeated squaring computes that power in about p multiplications, reducing modulo 1000000007 each time.',
  ],
  'exhaustive-search': [
    'One option is to try every array reachable by bit swaps and keep the smallest product.',
    'This is correct for small p because the search covers every reachable state.',
    'The number of states grows very fast, so it is only practical for tiny widths such as p up to 3.',
  ],
  'loop-multiply': [
    'A second option multiplies by top minus one once for each pair, in a plain loop.',
    'This is simple and correct, but the loop runs 2^(p-1) - 1 times.',
    'That is far too many steps when p is large.',
  ],
  'sort-and-pair': [
    'A third view sorts the values and pairs the smallest with the largest.',
    'That produces the same pairs as the complement rule, since each pair sums to top.',
    'Sorting 2^p values costs more than reading the complements directly.',
  ],
  'chosen-strategy': [
    'Use the complement pairs and the top value directly.',
    'Compute the pair count from p, then one fast power gives the product of the pairs.',
    'This needs about p multiplications for the official bound, after modular reduction.',
  ],
}

// Implementation beats: an authored lead-in and follow-up around each trace frame's own message.
const IMPLEMENTATION = {
  pairs: {
    lead: 'Take the next pair of values that sum to the top value.',
    follow: 'The pair product drops to top minus one, the smallest product any pair with this sum can reach.',
    empty: 'With p = 1 there are no pairs, so this scene has no step to show.',
    emptyFollow: 'The loop over pairs runs zero times and the answer comes from the top value alone.',
  },
  power: {
    lead: 'Every remaining pair now contributes the same factor, top minus one.',
    follow: 'Repeated squaring computes this power in about p multiplications.',
  },
  done: {
    lead: 'The largest value is never swapped, so it stays as one factor of the product.',
    follow: 'Reduced modulo 1000000007, this number is the answer.',
  },
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (PHASE_SCENES.includes(id)) {
    const text = IMPLEMENTATION[id]
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === id)
    if (!frames.length) return [{ title: scene.title, narration: `${text.empty} ${text.emptyFollow}` }]
    return frames.map(step => ({ title: scene.title, narration: `${text.lead} ${step.message} ${text.follow}`, step }))
  }
  if (EDGE[id]) return [{ title: scene.title, narration: EDGE[id]().join(' '), p: edgeP[id] }]
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id].join(' ') }]
  return [{ title: scene.title, narration: scene.title }]
}

// The bit width each edge scene illustrates (null when the scene has no value list to draw).
export const edgeP = {
  'edge-one-bit': edgeExamples.oneBit,
  'edge-first-pair': edgeExamples.twoBits,
  'edge-top-fixed': edgeExamples.threeBits,
  'edge-zero-exponent': edgeExamples.oneBit,
  'edge-pair-count': edgeExamples.threeBits,
  'edge-modulo': edgeExamples.fiveBits,
  'edge-bit-limit': null,
  'edge-large-width': null,
}
