// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored matrices for the edge-case scenes. They are invented for teaching and are not copied from any statement.
export const edgeExamples = {
  zeroAbsorbs: [[1, -2], [3, 0]],
  oddNoZero: [[-3, 2], [5, 1]],
  evenParity: [[-1, -2], [3, 4]],
  allNonnegative: [[4, 1], [2, 9]],
}

// Which authored matrix each scene shows.
const EXAMPLE_FOR_SCENE = {
  'req-one-negative-left': 'oddNoZero',
  'edge-zero-absorbs': 'zeroAbsorbs',
  'edge-even-parity': 'evenParity',
  'edge-all-nonnegative': 'allNonnegative',
}

// The trace phases used by the implementation scenes. Scene ids equal phase ids.
const IMPLEMENTATION_PHASES = ['scan', 'parity', 'done']

const IMPLEMENTATION_NARRATION = {
  scan: 'Visit one cell and add its magnitude, ignoring the sign, to the running total. A negative value also bumps the negative count, and the smallest magnitude seen so far is kept.',
  parity: 'The parity of the negative count decides whether every sign can become positive. An even count pairs off completely, while an odd count leaves exactly one value negative.',
  done: 'With an even count the answer is the full total of magnitudes. With an odd count it is that total minus twice the smallest magnitude, because that smallest value is the one left negative.',
}

const TEXT = {
  'input-output': 'The input is a square matrix of integers, from 2 by 2 up to 4 by 4. The output is the largest sum the matrix can reach after any number of allowed sign flips.',
  'expected-answer': 'A flip changes the sign of two neighbours at once, so the total sum is never the only thing to track. The answer is the best sum reachable from the starting signs.',
  'req-adjacent-flip': 'One operation picks two cells that share an edge and negates both. Diagonal neighbours do not count, so the operation always touches exactly two cells.',
  'req-parity-invariant': 'Each operation changes the number of negative entries by exactly 0 or by 2, so its parity never changes. Whatever the starting parity is, it stays fixed for the whole matrix.',
  'req-one-negative-left': 'When the parity is odd, at least one entry must remain negative. The best choice is to leave the entry with the smallest magnitude negative, which costs the least.',
  'req-grid-size': 'The matrix is square, and each side has between 2 and 4 entries. This keeps the trace small enough to show every cell in order.',
  'req-sum-of-magnitudes': 'Ignoring signs gives the largest possible total when every entry can be made positive. Every other arrangement loses at least the magnitudes of the negatives that remain.',
  'edge-zero-absorbs': 'A zero has no sign, so negating it changes nothing. A zero therefore absorbs the leftover negative sign at no cost, and the answer is the full total.',
  'edge-even-parity': 'With an even number of negatives, every negative can be paired with another and flipped together. All magnitudes can then be made positive.',
  'edge-all-nonnegative': 'If no entry is negative, the parity is even and the answer is simply the sum of all entries. No flip is needed.',
  'intuition-parity': 'Think of each negative sign as a token. Flipping two neighbours moves or removes tokens in pairs, so the count of tokens never changes its parity.',
  'intuition-smallest': 'When one negative must remain, every other cell can be positive. The loss is twice the magnitude of the cell that stays negative, so pick the smallest magnitude.',
  'intuition-zero': 'A zero behaves as a free sign. It can take either sign without changing the sum, so an odd parity costs nothing when a zero is present.',
  'alt-try-every-sign': 'One approach tries every pattern of signs that has the right parity. It is correct, but the number of patterns doubles with each cell, so it is too slow for larger matrices.',
  'alt-flip-greedily': 'Another idea flips the most negative pair at each step until no pair is left. It can stop at a poor arrangement when an odd negative sign remains in the wrong cell.',
  'alt-sort-magnitudes': 'Sorting the magnitudes finds the smallest one directly. That still needs a sort, which costs more than a single pass that tracks the minimum.',
  'chosen-formula': 'Scan once to get the total of magnitudes, the count of negatives and the smallest magnitude. Then apply one parity check to decide the answer.',
}

function solveExample(matrix) {
  return buildTrace(parseInput(JSON.stringify(matrix))).result
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASES.includes(scene.id)) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${IMPLEMENTATION_NARRATION[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `This input has no ${scene.id} step, so this scene only names the phase.` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input the answer is ${run.result}.` }]
  }
  const exampleKey = EXAMPLE_FOR_SCENE[scene.id]
  if (exampleKey) {
    const matrix = edgeExamples[exampleKey]
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For ${JSON.stringify(matrix)} the answer is ${solveExample(matrix)}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
