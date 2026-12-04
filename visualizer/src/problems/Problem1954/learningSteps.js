// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None is taken from a problem statement.
export const edgeExamples = {
  small: 4,
  exactFirst: 12,
  justAboveFirst: 15,
  exactSecond: 60,
  justAboveSecond: 61,
  largest: 999999999,
}

// Each requirement scene is one edge case and uses one of the examples above.
export const edgeScenes = {
  'edge-small-need': { example: 'small', text: 'A small target still needs a whole ring. The half-side must be at least 1, because a plot with half-side 0 holds no apples.' },
  'edge-exact-first': { example: 'exactFirst', text: 'When the target equals the count for half-side 1, that half-side is enough. The search must accept equality, not only values above it.' },
  'edge-just-above-first': { example: 'justAboveFirst', text: 'One more apple than the half-side 1 count forces half-side 2. The answer jumps to the next square, not to a fraction of one.' },
  'edge-exact-second': { example: 'exactSecond', text: 'The count for half-side 2 is exactly 60. Meeting that target exactly keeps half-side 2 as the answer.' },
  'edge-just-above-second': { example: 'justAboveSecond', text: 'Sixty-one apples cannot fit in half-side 2, so half-side 3 is needed. Each step past an exact count moves the answer to the next ring.' },
  'edge-largest-target': { example: 'largest', text: 'A target near one billion needs a half-side of a few hundred, not a huge loop. The search finds it in about seventeen probes, and the answer is still a multiple of eight.' },
  'edge-search-bound': { example: 'largest', text: 'The search range runs to half-side 100000, which is far above what any allowed target needs. The search never reaches its upper bound for these inputs.' },
  'edge-input-range': { example: null, text: 'Inputs outside 1 to 1000000000 are rejected before the search starts. An empty or zero target would have no half-side to report.' },
}

const TEXT = {
  'input-output': 'The input is one integer, the number of apples needed, from 1 to 1000000000. The output is the smallest perimeter of a square garden that holds at least that many apples.',
  'expected-answer': 'For the current input, the perimeter is eight times the smallest half-side that is large enough. The answer is always a multiple of eight.',
  'intuition-growth': 'Apples per half-side grow with k, so the count never decreases as the garden gets bigger. A threshold on a growing quantity can be searched in halves.',
  'intuition-ring': 'Each ring around the centre adds apples, and the total for half-side k is the sum of those rings. The closed form 2k(k+1)(2k+1) gives that total in constant time.',
  'intuition-halve': 'Each probe tests a middle half-side and throws away half of the remaining range. A few dozen probes are enough to cover every half-side up to 100000.',
  'alternatives-linear': 'Trying k = 1, 2, 3 and so on until the count is large enough is correct. It takes about 630 checks for the largest input, and that cost grows with the answer.',
  'alternatives-root': 'The total is roughly 4k cubed, so a cube-root estimate gives a close starting half-side. The estimate still needs a check and a small correction on each side.',
  'alternatives-rings': 'Adding rings one at a time keeps a running total and stops when the total reaches the target. This is easy to follow but repeats the work the formula already does.',
  'chosen-strategy': 'Binary search the half-side with the closed-form count as the test. It needs about 17 probes for the full range and returns the smallest sufficient half-side.',
}

const PROBE_WHY = 'Each probe removes half of the remaining half-side range, so the count of probes stays small.'
const DONE_WHY = 'The search has narrowed the range to one half-side, and the perimeter is that half-side times eight.'

// Trace-derived beats for the implementation scenes. Probe beats come from frames whose phase is 'probe'; done from 'done'.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'probe' || scene.id === 'done') {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({
      title: scene.title,
      narration: scene.id === 'probe'
        ? `Current range: half-sides from ${step.lo} to ${step.hi}. ${step.message} ${PROBE_WHY}`
        : `${step.message} ${DONE_WHY}`,
      step,
    }))
  }
  if (edgeScenes[scene.id]) {
    const { example, text } = edgeScenes[scene.id]
    if (!example) return [{ title: scene.title, narration: text }]
    const needed = edgeExamples[example]
    const result = buildTrace({ needed }).result
    return [{ title: scene.title, narration: `${text} For ${needed} apples the perimeter is ${result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
