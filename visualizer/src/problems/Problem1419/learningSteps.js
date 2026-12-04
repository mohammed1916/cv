// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Edge-case inputs for the requirement scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  'edge-minimal-croak': 'croak',
  'edge-single-letter': 'c',
  'edge-stray-k': 'k',
  'edge-reuse': 'croakcroak',
  'edge-out-of-order': 'corak',
  'edge-unfinished': 'croakc',
  'edge-repeated-letters': 'cccrrroooaaakkk',
  'edge-length-limit': 'croak'.repeat(100),
}

// Two frogs croak at the same time, interleaved.
export const overlapExample = 'ccrrooaakk'

// Implementation scenes draw beats from the trace frames whose phase is in this list, in trace order.
const FRAME_KINDS = {
  'read-letter': ['scan'],
  'start-croak': ['start'],
  'advance-croak': ['advance'],
  'finish-croak': ['finish'],
  'count-frogs': ['count'],
  'reject-invalid': ['check'],
  'return-result': ['result'],
}

const FALLBACK = {
  'read-letter': 'This input has no letters to read.',
  'start-croak': 'No letter in this input starts a croak.',
  'advance-croak': 'No letter in this input moves a frog to a later stage.',
  'finish-croak': 'No croak in this input reaches its final k.',
  'count-frogs': 'No letter in this input is processed before the check.',
  'reject-invalid': 'This input never reaches the invalid branch: every letter finds a frog waiting for it.',
  'return-result': 'The result is returned after the last check.',
}

const TEXT = {
  'input-output': 'The input is a JSON string made only of the letters c, r, o, a and k, with 1 to 500 characters. The output is the fewest frogs that could have produced it, or -1 when no set of complete croaks matches the string. Each letter is one sound, read from left to right.',
  'expected-answer': 'The answer is one number for the whole string. It equals the largest number of frogs that are mid-croak at the same moment. If any croak is incomplete or out of order, the answer is -1 instead.',
  'letter-order-rule': 'A complete croak is the letters c, r, o, a and k in that exact order. A frog must say each letter before it can say the next one. So an r, o, a or k is only valid when a frog is waiting for it.',
  'frog-overlap-rule': 'Croaks can overlap, so two frogs can be mid-croak at the same time. Each c starts a croak that can run alongside others. The answer counts the most frogs active at one moment, not the number of c letters.',
  'edge-minimal-croak': 'Edge case: the shortest complete input is one full croak, and the answer is the trivial one: a single frog. Nothing overlaps, so the largest count of simultaneous frogs is one.',
  'edge-single-letter': 'Edge case: a single c is the smallest input that is not a full croak. The frog starts and never finishes, so the answer is -1.',
  'edge-stray-k': 'Edge case: a k with no frog in its final stage has nothing to finish. The input "k" is invalid from its first letter, so the answer is -1.',
  'edge-reuse': 'Edge case: a frog that finishes a croak becomes free to start another one. The input "croakcroak" uses one frog twice, one croak after the other, so the answer stays at 1.',
  'edge-out-of-order': 'Edge case: in "corak" the o comes right after the c, before any frog has said r. Nothing is waiting for an o, so the answer is -1.',
  'edge-unfinished': 'Edge case: "croakc" has a complete croak followed by a c that starts a new croak which never finishes. The last frog is still waiting for its r, o, a and k, so the answer is -1.',
  'edge-repeated-letters': 'Edge case: "cccrrroooaaakkk" has three frogs that move through each stage together. All three are mid-croak at the same moment, so the answer is 3.',
  'edge-length-limit': 'Edge case: the longest allowed input is 500 letters, here one hundred complete croaks in a row. Each croak finishes before the next begins, so the answer is 1, and the work grows only with the length.',
  'waiting-counters': 'Reason first: frogs are interchangeable, so only the number waiting at each stage matters, not which frog it is. Each letter then moves one count from one stage to the next. A letter with an empty counter before it is invalid.',
  'peak-count': 'Reason first: every frog that is mid-croak needs its own body at that moment, so the busiest moment sets the minimum. Each time the total rises, it becomes a candidate. The answer is the largest candidate.',
  'closing-check': 'Reason first: a frog still waiting for a later letter has an unfinished croak, and the sound cannot be explained. So at the end every counter must be zero, which confirms that every croak completed.',
  'alt-brute-force': 'Brute force tries every way to split the letters into subsequences that each spell croak. Cost: the number of splits grows exponentially with the length, so it only works for very short strings.',
  'alt-frog-pool': 'A frog pool keeps one record per frog and scans the pool for each letter. It is correct and easy to follow, but each letter costs time proportional to the number of frogs, so the cost is O(n times frogs).',
  'alt-stage-counters': 'Four waiting counters track the same information in fixed memory. Each letter does constant work, so the cost is O(n) time and O(1) extra space. This is the approach the visualizer shows.',
  'chosen-strategy': 'Use the stage counters. They run in linear time, and each letter is checked against the counter for the stage before it. The largest total is recorded as the string is read, and the final check decides between that peak and -1.',
}

const EDGE_SCENES = Object.keys(edgeExamples)

// Frame kind: the stage a trace frame belongs to. Frames carry it in `phase`.
const frameKind = frame => frame.kind ?? frame.phase

// One beat per matching trace frame for the implementation scenes; one narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frameKind(frame)))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export function answerFor(sound) {
  return buildTrace(sound).result
}

export { EDGE_SCENES, frameKind }
