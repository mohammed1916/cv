// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. Each one exercises one requirement or edge case; none is copied from a statement.
export const edgeCases = [
  { id: 'edge-every-two', input: [4, 6, 9, 12, 15], answer: 6, text: 'Every interior value passes the global test, so each of the three interior positions earns two.' },
  { id: 'edge-equal-neighbors', input: [1, 3, 3, 5], answer: 0, text: 'The equal pair stops both the global and the neighbour test, because a strict comparison fails on equal values.' },
  { id: 'edge-single-interior', input: [1, 5, 9], answer: 2, text: 'With three values there is exactly one interior position, and it passes the global test.' },
  { id: 'edge-local-one', input: [1, 4, 5, 2, 6], answer: 1, text: 'The 4 fails the global test because the 2 on the right is too small, but its neighbours 1 and 5 make the local chain, so it earns one.' },
  { id: 'edge-descending', input: [9, 7, 4, 2], answer: 0, text: 'A falling run has no interior value that is bigger than its left neighbour, so every position earns zero.' },
  { id: 'edge-longest', input: [5, 8, 10, 12, 15, 18, 21, 22, 24, 27, 29, 30, 31, 33, 35, 36, 40, 41, 42, 44, 46, 47, 48, 50, 53, 55, 56, 58, 60, 61], answer: 56, text: 'At the maximum length of 30, a strictly increasing array gives all 28 interior positions a beauty of two.' },
]

export const edgeExamples = Object.fromEntries(edgeCases.map(c => [c.id, c.input]))

// Only the trace phases produce implementation beats; the walkthrough scene uses the whole trace.
const PHASE_TEXT = {
  start: 'Before any scoring, the prefix maxima and suffix minima are filled in. Each prefix maximum covers everything to the left, and each suffix minimum covers everything to the right.',
  done: 'The beauty of every interior index has been added to the running total. That total is the answer.',
}

function beautyReason(beauty) {
  if (beauty === 2) return 'The prefix maximum to the left is smaller and the suffix minimum to the right is larger, so the global test passes.'
  if (beauty === 1) return 'The global test fails, but the two immediate neighbours are strictly increasing around this value.'
  return 'Neither the global test nor the neighbour test holds, so this index adds nothing.'
}

const TEXT = {
  'input-output': 'The input is an array of 3 to 30 whole numbers from 1 to 100. The output is one number: the sum of beauty over every interior index.',
  'expected-answer': 'For the current input, the answer is the total of the beauty values shown in the walkthrough. Each interior index contributes 0, 1, or 2.',
  'requirement-global-rule': 'Beauty 2 needs a strict comparison against everything. Every value to the left must be smaller, and every value to the right must be larger. One counterexample on either side removes the two points.',
  'requirement-neighbor-rule': 'Beauty 1 is the weaker fallback. It only checks the immediate neighbours: the value before must be smaller and the value after must be larger. It applies only when the global rule has already failed.',
  'intuition-prefix': 'A prefix maximum answers the left-side question in one number. If the current value is above that maximum, nothing on the left can be bigger.',
  'intuition-suffix': 'A suffix minimum answers the right-side question the same way. If the current value is below that minimum, nothing on the right can be smaller.',
  'intuition-neighbours': 'The neighbour rule needs only two comparisons per index. It is a fallback, so it is checked only after the global rule fails.',
  'alt-pairwise': 'Checking every left and right value for each index is correct but slow. For each interior index it rescans the whole array, which makes the work grow with the square of the length.',
  'alt-running-max': 'Keeping a running maximum from the left and a running minimum from the right still needs two arrays, but each is built in one pass. Each index is then a constant-time check.',
  'alt-neighbours-only': 'Only using neighbours would be fast but wrong: it would miss the 2-point cases where a value is larger than everything to its left, not just its neighbour.',
  'chosen-strategy': 'Build prefix maxima and suffix minima in two linear passes, then score each interior index with constant-time checks. The total work is linear in the length.',
}

// Frame beats for the implementation scenes. The scene id is a trace phase; each frame of that phase becomes one beat.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'start' || scene.id === 'beauty' || scene.id === 'done') {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    return frames.map(step => {
      const narration = scene.id === 'beauty'
        ? `${beautyReason(step.snapshot.beauty)} ${step.message}`
        : `${PHASE_TEXT[scene.id]} ${step.message}`
      return { title: scene.title, narration, step }
    })
  }
  const edge = edgeCases.find(c => c.id === scene.id)
  if (edge) return [{ title: scene.title, narration: `Example ${JSON.stringify(edge.input)} gives ${edge.answer}. ${edge.text}` }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// Result for an input, computed by the same trace the visualizer uses.
export function answerFor(nums) {
  return buildTrace(nums).result
}
