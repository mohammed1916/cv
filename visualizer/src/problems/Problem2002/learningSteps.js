// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, phases } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are not taken from any problem statement.
export const edgeExamples = {
  twoLetters: 'ba',
  repeatPair: 'aa',
  allEqual: 'aaaa',
  nonContiguous: 'abcba',
  disjoint: 'aabb',
  distinct: 'abcd',
}

const solve = s => buildTrace(s).result

// Implementation scenes share their ids with the trace phases that emit frames.
const IMPLEMENTATION = new Set(['start', 'split', 'measure', 'done'])

const PHASE_NOTE = {
  start: 'Every split starts from a product of zero, so the first real split replaces it.',
  split: 'Each position goes to side A, to side B, or to neither, and the other side is the rest of the string.',
  measure: 'Only a split that beats the stored product is recorded, so the best split is always kept.',
  done: 'The stored product is the answer, because every split has been compared.',
}

const TEXT = {
  'input-output': s => `The input is a JSON object with one string s of 2 to 12 lowercase letters. The output is the largest product of the lengths of two disjoint palindromic subsequences. For "${s}", the answer is ${solve(s)}.`,
  'expected-answer': s => `The answer is the best product over all splits of the positions. For "${s}", that best product is ${solve(s)}. Each split is checked by measuring both sides.`,
  'two-sides': () => 'Each position of the string goes to side A, to side B, or to neither. Two disjoint palindromes never share a position, so a split is a complete description of the choice. Positions left out of both sides do not count.',
  'palindrome-interval': () => 'The longest palindromic subsequence of one side is found by an interval table. The table is filled from the shortest intervals outward, and a matching pair of ends adds 2 to the inside length. The table gives the length for each side of a split.',
  'best-pair': () => 'Once both sides of a split are measured, their lengths multiply to one candidate product. The answer is the largest candidate over every split. Keeping only the best product so far is enough, because no other value is needed later.',
  'three-way-assignment': () => 'Each position can be assigned to A, B or neither, which gives 3 to the power of n assignments. It is exact and easy to explain, but it does more work than necessary for the small limits here.',
  'subset-best-inside': () => 'Another approach precomputes the best palindrome inside every subset of positions, then pairs each subset with its complement. It reuses earlier results, but it needs a table over all subsets and more bookkeeping.',
  'greedy-first-pick': () => 'A greedy rule takes the longest palindrome first and then looks for the longest one in the remaining letters. It is quick to state, but the first choice can use letters that a different split would have used better, so it is not safe.',
  'chosen-strategy': () => 'The chosen strategy tries every split of positions by bitmask, measures both sides with the interval table, and keeps the best product. With n up to 12 this is small enough to show every step.',
  'walkthrough': () => 'The walkthrough follows the full trace from start to result. Each recorded frame is a split that beat the stored product, followed by the final answer.',
}

const EDGE = {
  'edge-two-letters': () => `"${edgeExamples.twoLetters}" has two different letters. Putting both letters on one side leaves the other side empty, which scores 0. Splitting them gives one letter per side, each a palindrome of length 1, so the product is ${solve(edgeExamples.twoLetters)}.`,
  'edge-repeat-pair': () => `"${edgeExamples.repeatPair}" has two equal letters. Putting both in one side gives a product of 2 × 0 = 0, but giving one letter to each side gives 1 × 1 = 1. The answer is ${solve(edgeExamples.repeatPair)}.`,
  'edge-all-equal': () => `"${edgeExamples.allEqual}" has four equal letters, so every subsequence is a palindrome. Two sides of two letters give 2 × 2 = 4, while an uneven split such as 3 and 1 gives only 3. The answer is ${solve(edgeExamples.allEqual)}.`,
  'edge-non-contiguous': () => `In "${edgeExamples.nonContiguous}", side A takes positions 0, 2 and 4 to spell "aca", and side B takes positions 1 and 3 to spell "bb". A palindromic subsequence does not need adjacent letters, so the skipped c does not matter. The product is 3 × 2 = ${solve(edgeExamples.nonContiguous)}.`,
  'edge-disjoint': () => `In "${edgeExamples.disjoint}", each position can belong to at most one side. The best split puts the two a's in side A and the two b's in side B, giving "aa" and "bb" for a product of 2 × 2 = ${solve(edgeExamples.disjoint)}. A letter cannot be counted in both palindromes.`,
  'edge-distinct': () => `"${edgeExamples.distinct}" has no repeated letter, so every palindrome is a single letter. Any split with both sides nonempty scores 1 × 1 = 1. The answer is ${solve(edgeExamples.distinct)}, not 0.`,
  'edge-empty-side': () => `An empty side has a longest palindrome of length 0, so any split with an empty side scores 0. For "aa", that is 2 × 0 = 0 for the split with both letters on one side. One letter on each side gives ${solve('aa')}, so the zero split never wins for two or more letters.`,
  'edge-input-limits': () => 'The input must be a JSON object whose s is a string of 2 to 12 lowercase letters. A one-letter string, an uppercase letter or a longer string is rejected before any trace step runs. The visualization keeps n at 12 or less.',
}

// One beat per frame for the implementation scenes, with the phase note added to the frame's own message.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    const steps = (run?.frames ?? []).filter(frame => frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[scene.id]}`, step }))
    // Phases without frames (such as split) fall back to the phase description from the trace.
    const phase = phases.find(p => p.id === scene.id)
    return [{ title: scene.title, narration: `${phase.description} ${PHASE_NOTE[scene.id]}` }]
  }
  const s = run?.input ?? edgeExamples.nonContiguous
  const text = EDGE[scene.id] ?? (TEXT[scene.id] ? () => TEXT[scene.id](s) : null)
  if (text) return [{ title: scene.title, narration: text() }]
  return [{ title: scene.title, narration: 'The walkthrough follows the full trace from start to result. Each recorded frame is a split that beat the stored product, followed by the final answer.' }]
}
