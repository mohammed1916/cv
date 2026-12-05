// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: 7,
  allEven: 4826,
  allOdd: 5173,
  zeroDigit: 3050,
  repeated: 5511,
  crossParity: 1928,
}

// Split the digits of a number into its digit list, odd pool and even pool, each pool largest first.
export function digitPools(num) {
  const digits = String(num).split('').map(Number)
  const odd = digits.filter(d => d % 2 === 1).sort((a, b) => b - a)
  const even = digits.filter(d => d % 2 === 0).sort((a, b) => b - a)
  return { digits, odd, even }
}

// The answer for one number, read from the same trace the visual uses.
export function answerFor(num) {
  return buildTrace({ num }).result
}

// Shows what an example does: its digits, its pools and the largest reachable number.
export function explainExample(num) {
  const { digits, odd, even } = digitPools(num)
  const answer = answerFor(num)
  return { num, digits, odd, even, answer, changed: answer !== num }
}

// Each trace phase is one implementation scene. The scene draws only the frames of its phase.
const PHASE_SCENES = {
  'build-pools': 'pools',
  'place-digits': 'place',
  'return-result': 'done',
}

// One sentence of reasoning per phase, spoken before that frame's own message.
const PHASE_WHY = {
  pools: 'A swap only exchanges two digits of the same parity, so the odd digits and the even digits form two separate pools.',
  place: 'Each position keeps its parity class, so it must take from the matching pool, and the largest value left there is the best choice.',
  done: 'Every position now holds its best digit, so the digits read in order form the largest reachable number.',
}

const TEXT = {
  'input-output': 'The input is an object with one integer num, from 1 to 1000000000. The output is the largest number reachable by swapping digits of the same parity. Only the digits move, so the length stays the same.',
  'expected-answer': 'The answer for the current input is shown below. It is computed by placing the largest available digit of the right parity in each position.',
  'digit-parity-rule': 'A swap may exchange two digits only when they have the same parity. An odd digit never lands on an even digit’s position, and the reverse is also true.',
  'edge-single-digit': 'A single digit has no partner to swap with, so the number is its own answer. The example 7 has nothing to exchange.',
  'edge-all-even': 'When every digit is even, all digits share one pool and any order is reachable. Here the even pool is sorted, so the largest digits go first.',
  'edge-all-odd': 'When every digit is odd, all digits share the odd pool. The same sorting rule applies, and the answer is the digits in descending order.',
  'edge-zero-digit': 'Zero is even, so it can only trade with other even digits. It cannot move into a position that needs an odd digit, and it is placed last among the even digits.',
  'edge-repeated-digits': 'Equal digits are interchangeable. Each copy keeps its own pool entry, so a repeated digit is counted once per occurrence.',
  'edge-already-largest': 'If every position already holds the largest digit of its own parity, the answer equals the input. Nothing can be improved, so the visual shows no change.',
  'edge-cross-parity': 'An odd digit can never swap with an even digit. In 1928 the 1 and the 2 cannot trade places, so the odd digits stay in odd slots and the even digits stay in even slots.',
  'edge-no-leading-zero': 'The input has no leading zero, and zero can only trade with another even digit. A zero therefore never becomes the first digit of the answer.',
  'two-pools': 'Splitting the digits by parity gives two pools. Sorting each pool from largest to smallest puts the best candidate at the front of each pool.',
  'greedy-slot': 'Walk the positions from left to right. Each position takes the largest unused digit of its own parity, because an earlier position can never be improved by a later choice.',
  'exchange-argument': 'Suppose a larger digit of the right parity was left for a later position. Swapping it forward within its parity class gives a larger number, so the greedy choice is never worse.',
  'all-swap-closure': 'One approach collects every number reachable by repeated same-parity swaps, then takes the maximum. It is correct, but the number of reachable arrangements grows quickly with the digit count.',
  'pairwise-improvement': 'Another approach tries every pair of same-parity digits and keeps any swap that raises the number, repeating until nothing improves. Each pass costs time quadratic in the digit count, and it may need many passes.',
  'pool-greedy': 'The chosen approach sorts each parity pool once and fills positions from the pools. It reads each digit a fixed number of times, so the work is near linear apart from the sort.',
  'chosen-strategy': 'Sort the odd and even pools, then fill each position from the matching pool. This is the approach the visual follows, and it avoids searching over swaps.',
  'build-pools': 'Each digit is sorted into its parity pool. Each pool is kept largest first, so its front is the best digit left for that parity.',
  'place-digits': 'Each position in turn reads its own digit, then takes the front of the matching pool. The position’s output is that pool digit, not the original digit.',
  'return-result': 'Every position now holds a digit, so the output is read in order. The result is the largest number reachable under the parity rule.',
  'walkthrough': 'The complete execution below steps through the full trace, one operation at a time.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
