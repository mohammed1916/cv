// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching bounds for the edge-case scenes. These are not copied from any problem statement.
export const edgeExamples = {
  smallest: 1,
  equalLegs: 2,
  overBound: 4,
  orderedPairs: 6,
  scaledOut: 9,
  scaledIn: 12,
}

// One requirement scene per edge case. `say` is the authored explanation; the answer is computed from the trace.
export const edgeCaseScenes = [
  { id: 'edge-smallest-bound', n: edgeExamples.smallest, say: 'With the smallest bound, the only pair is (1, 1), and 1² + 1² = 2 is not a perfect square.' },
  { id: 'edge-equal-legs', n: edgeExamples.equalLegs, say: 'Equal legs a = b sum to 2a², which is never a perfect square for a positive a.' },
  { id: 'edge-hypotenuse-over-bound', n: edgeExamples.overBound, say: 'The pair (3, 4) has hypotenuse 5, which is larger than n = 4, so it is not counted.' },
  { id: 'edge-ordered-pairs', n: edgeExamples.orderedPairs, say: 'The triple (3, 4, 5) fits, and both orders (3, 4) and (4, 3) are counted as separate answers.' },
  { id: 'edge-scaled-triple-out', n: edgeExamples.scaledOut, say: 'The scaled triple (6, 8, 10) has hypotenuse 10, which is larger than n = 9, so only the (3, 4, 5) pairs remain.' },
  { id: 'edge-scaled-triple-in', n: edgeExamples.scaledIn, say: 'At n = 12 the scaled triple (6, 8, 10) fits, so its two orders join the (3, 4, 5) pairs.' },
  { id: 'edge-input-above-cap', n: null, say: 'The visualizer accepts n only up to 12, so an input of 13 is rejected before any step runs.' },
  { id: 'edge-input-below-range', n: null, say: 'The bound must be at least 1, so an input of 0 is rejected before any step runs.' },
]

const TEXT = {
  'input-output': 'The input is one integer n. The answer counts ordered pairs (a, b) with 1 ≤ a, b ≤ n whose squares sum to c² for some integer c no larger than n.',
  'expected-answer': 'Each ordered pair contributes at most one answer, because c is fixed by a and b. The answer is the number of pairs that pass the test.',
  'pair-rule': 'A pair counts only when a² + b² is a perfect square c², and c stays within the bound. Both legs must also be inside the bound.',
  'square-idea': 'For each pair, the sum of squares is a candidate for c². Checking whether it is a perfect square is a single integer square root.',
  'bounded-search': 'Every pair with both legs up to n is tested once. The bound fixes the search size, so the work is finite and easy to inspect.',
  'root-check': 'Taking the integer square root of the sum gives c. The sum is a perfect square exactly when c times c equals the sum again.',
  'pairs-scan': 'Testing every pair of legs costs about n² checks, and each check is constant work. This is the method the visualizer runs.',
  'triples-brute': 'Trying every triple (a, b, c) costs about n³ checks. It is correct but slower, so it is useful only as a cross-check.',
  'hypotenuse-first': 'Fixing c and searching for legs also works, but it still needs a pair search for each c. It gives no saving at these bounds.',
  'chosen-strategy': 'Scan all leg pairs with an integer square-root test. The count is returned after the last pair.',
  'walkthrough': 'Each scan step is recorded as a frame, so every pair can be inspected. The final frame reports the count.',
}

const EDGE_TEXT = Object.fromEntries(edgeCaseScenes.map(edge => [edge.id, edge]))

// Narration for one scan frame: the pair under test, what the test found, and the running count.
function scanNarration(step) {
  return `Test the pair (${step.a}, ${step.b}). ${step.message} The running count is ${step.count}.`
}

// Narration for the final frame: the scan has ended and the count is the answer.
function doneNarration(step) {
  return `Every pair from 1 to n has been tested. ${step.message} That count is the answer.`
}

// One beat per frame for the implementation scenes; an edge or text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'scan' || scene.id === 'done') {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: scene.id === 'done' ? doneNarration(step) : scanNarration(step), step }))
  }
  const edge = EDGE_TEXT[scene.id]
  if (edge) {
    if (edge.n === null) {
      // Out-of-range inputs have no answer; the parser's rejection is the result.
      const rejectedInput = scene.id === 'edge-input-above-cap' ? '13' : '0'
      const rejected = (() => { try { parseInput(rejectedInput); return false } catch { return true } })()
      return [{ title: scene.title, narration: `${edge.say} Result: ${rejected ? 'rejected' : 'accepted'}.`, rejected }]
    }
    const answer = buildTrace({ n: edge.n }).result
    return [{ title: scene.title, narration: `${edge.say} For n = ${edge.n}, the answer is ${answer}.`, answer }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
