// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { phases } from './algorithm.js'

// Fixed teaching examples, authored here for this lesson (not copied from any problem statement).
// Each one isolates one residue pattern so the edge-case scenes can point at it.
export const edgeExamples = {
  singleStone: [4],
  zeroStone: [3],
  noZeros: [1, 2],
  missingResidue: [3, 3, 1, 1],
  imbalanceTwo: [3, 1, 1, 1, 2],
  imbalanceThree: [3, 1, 1, 1, 1, 2],
}

// Expected answers for the edge examples, checked by the node test against buildTrace.
export const edgeExpected = {
  singleStone: false,
  zeroStone: false,
  noZeros: true,
  missingResidue: false,
  imbalanceTwo: false,
  imbalanceThree: true,
}

// Each implementation scene shows the trace frames of one algorithm phase.
const PHASE_SCENES = {
  'count-residues': 'start',
  'even-zeros-rule': 'rule',
  'odd-zeros-rule': 'odd',
  'result': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON array of stone values, with 1 to 60 whole numbers from 1 to 10000. The output is true when Alice wins and false when she does not. Only the array is needed to decide the answer.',
  'expected-answer': 'The answer for the current input is shown below. It is computed from the residue counts, so the order of the stones does not change it. The same counts always give the same answer.',
  'residue-rule': 'Each stone matters only through its value modulo three, so every stone is sorted into residue 0, 1 or 2. Players alternate removing stones from the pile, and a move that makes the running total divisible by three loses for the player who made it. If every stone is removed without that happening, Bob wins.',
  'intuition-residues': 'Replacing each value with its remainder after division by three keeps everything the game depends on. Two stones with the same remainder behave the same way, so counting them is enough.',
  'intuition-zeros': 'Stones with residue 0 can never be played safely on their own, because they keep the running total unchanged. Whether their count is even or odd changes which other residues the players must use.',
  'intuition-gap': 'When the zero count is odd, the two other residues must be unbalanced by more than two. A gap of exactly two is still a loss for Alice.',
  'alt-brute': 'A full game-tree search tries every removal order and remembers the outcome of each state. It is correct but explores a huge number of states as the stone count grows.',
  'alt-memo': 'Remembering states by the set of removed stones and the running total still depends on which stones are left. The state space stays large even with memory.',
  'alt-counts': 'Counting residues in one pass keeps only three numbers. The rule then reads the answer directly from those numbers, so the work is linear in the number of stones.',
  'chosen-strategy': 'Count the residues in one pass, then apply the parity rule to the zero count. This is the approach the visualizer uses, and it matches the game-tree search on small random inputs.',
  'edge-single-stone': 'One stone with residue 1 is the only move, so the running total never becomes zero on Alice’s turn. Bob then has no stone to take, and Bob wins. The even-zero rule requires both residues 1 and 2, and only residue 1 is present, so the answer is false.',
  'edge-single-zero-stone': 'A single stone with residue 0 makes the running total divisible by three on the first move. Alice made that move, so she loses. The zero count is odd, and the gap between the other residues is zero, so the answer is false.',
  'edge-no-zero-stones': 'With no residue-0 stones, the zero count is even, so the rule needs both residue 1 and residue 2 to be present. Here both are present, and the answer is true.',
  'edge-missing-residue': 'Here the zero count is even, but there are no residue-2 stones. Without a residue-2 stone the even-zero rule cannot be satisfied, so the answer is false.',
  'edge-odd-gap-two': 'The zero count is odd, and the residue counts differ by exactly two. A gap of two is not more than two, so the answer is false. This is the boundary case for the odd rule.',
  'edge-odd-gap-three': 'The zero count is odd, and the residue counts differ by three. The gap is more than two, so the odd rule gives true. A one-stone change in either count would move the answer.',
  'edge-large-values': 'Values are reduced modulo three, so 10000 has residue 1 and behaves exactly like any other residue-1 stone. The largest values do not need special handling. The example here reuses the two-stone input to show the same rule.',
  'edge-repeated-residue': 'Many stones with the same residue give the same counts as one stone with a larger count. The rule only sees counts, so the repeated values do not add any new case. This example shows the zero count and the missing residue together.',
}


// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) {
      const why = phases.find(p => p.id === phase)?.description ?? ''
      return frames.map(frame => ({ title: scene.title, narration: `${why} ${frame.message}`.trim(), step: frame }))
    }
    return [{ title: scene.title, narration: `This input does not reach the ${phase} phase, so this scene has no step to draw. The other scenes show the path it takes.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
