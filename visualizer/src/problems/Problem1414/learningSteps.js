// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed edge-case inputs with the answer each scene states. Authored for this visualizer.
export const EDGE_EXAMPLES = {
  'edge-smallest-target': 1,
  'edge-needs-two': 4,
  'edge-needs-three': 12,
  'edge-exact-fibonacci': 21,
  'edge-just-below-fibonacci': 33,
  'edge-upper-limit': 1000000000,
}

// Summarise a target by running the same greedy trace the visualizer uses.
export function describeTarget(k) {
  const trace = buildTrace(k)
  return { k, result: trace.result, picks: trace.frames.at(-1).snapshot.picks, frames: trace.frames }
}

// Implementation scenes: each trace operation kind (frame phase) gets its own scene.
export const FRAME_PHASES = {
  'build-fibonacci': 'start',
  'pick-largest': 'inspect',
  'subtract-pick': 'update',
  'return-count': 'done',
}

const LEAD = {
  'build-fibonacci': 'The values are built once, before any subtraction, so every later choice draws from the same short list.',
  'pick-largest': 'Each pass asks which value is the largest one that still fits the remainder.',
  'subtract-pick': 'The chosen value is taken away and counted, so the remainder shrinks.',
  'return-count': 'When the remainder reaches zero, the number of picks is the answer.',
}

const TEXT = {
  'input-output': 'The input is one integer k from 1 to 1,000,000,000. The output is the fewest Fibonacci numbers whose sum is exactly k. The picks that reach the count are the evidence for it.',
  'expected-answer': 'The answer is a single count. A valid selection must add up to exactly k, using only Fibonacci values. Fewer picks is better.',
  'fibonacci-values': 'The usable values start 1, 2, 3, 5, 8, and continue by adding the two before. Only values that do not exceed k can appear in a sum for k. The list stops once the next value would pass k.',
  'reuse-rule': 'A value may be used more than once, so the question is about totals, not distinct values. Repeats are allowed by the rules. The count is what changes, not which values are legal.',
  'edge-smallest-target': 'When k is 1, the only value that fits is 1. One pick finishes the target, so this is the trivial answer.',
  'edge-needs-two': 'When k is 4, no single Fibonacci value equals it. The largest fit is 3, which leaves 1, and 1 is one more value.',
  'edge-needs-three': 'When k is 12, the largest fit is 8, which leaves 4. Four is not a Fibonacci value, so the remainder needs its own picks, 3 and then 1.',
  'edge-exact-fibonacci': 'When k is 21, it is itself a Fibonacci value. The largest fit is therefore k, the remainder becomes zero, and the loop stops after one pick.',
  'edge-just-below-fibonacci': 'When k is 33, the next Fibonacci value, 34, is one too large. The largest fit is 21, which leaves 12, and the smaller values then cover 12 with 8, 3, and 1.',
  'edge-upper-limit': 'When k is at the top of the allowed range, the list of values still stops just above k. Each pick shrinks the remainder quickly, so the run of picks stays short.',
  'edge-zero-rejected': 'Zero is outside the domain, because the problem asks for a positive target. The parser rejects any value below 1 before a trace is built. So this scene has no picks to show.',
  'growth': 'Each Fibonacci value is roughly one and a half times the value before it, so the list grows quickly. Only about forty values fit under one billion. A short list makes each choice cheap to check.',
  'shrink-remainder': 'After taking the largest fit f, the remainder is smaller than the value before f in the list. That is why the remainder drops sharply at every step. Few picks are needed as the target grows.',
  'greedy-why': 'The largest fit removes the most from the target while still fitting. Taking it first leaves the smallest remainder for the rest. This reason comes before the subtraction, which applies it.',
  'try-every-value': 'Brute force tries every usable value at every step and keeps the smallest count. The same remainder is reached by many different paths, so work repeats. The cost grows exponentially with the number of picks, which is slow for large targets.',
  'dp-table': 'A table from 0 up to k stores the fewest picks for each total. Each entry tries every Fibonacci value that fits. The time is about k times the length of the list, and the table needs k entries, which is far too large near one billion.',
  'greedy-largest': 'Take the largest value that fits, subtract it, and repeat on the remainder. Each step needs one short scan of the list, and the number of steps is small. It matched the exact table on every target from 1 to 400 in the tests.',
  'chosen-strategy': 'Greedy largest-first is the choice: it is fast, short to write, and it matched the exact table on every small target in the tests. The table served as the check, while greedy is the method shown. Each step takes the largest fit and subtracts it.',
}

// One beat per frame for the implementation scenes; one text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = FRAME_PHASES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    return steps.map(step => ({ title: scene.title, narration: `${LEAD[scene.id]} ${step.message}`, step }))
  }
  if (scene.id in EDGE_EXAMPLES) {
    const { k, result, picks } = describeTarget(EDGE_EXAMPLES[scene.id])
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For k = ${k}, the picks are ${picks.join(' + ')}, so the answer is ${result}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
