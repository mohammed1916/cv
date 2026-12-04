// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They were written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  zeroFirst: { num1: 0, num2: 9 },
  bothZero: { num1: 0, num2: 0 },
  equal: { num1: 7, num2: 7 },
  divisorRun: { num1: 12, num2: 3 },
  unitStep: { num1: 1, num2: 60 },
  largest: { num1: 60, num2: 25 },
}

const TEXT = {
  'input-output': 'The input is two non-negative integers, each at most 60 in this visualizer. The output is one number: how many subtraction operations are needed before one value reaches 0.',
  'expected-answer': 'The count depends only on the two values as they change, so every run ends with a single number. The trace below shows how that number is built, one operation at a time.',
  'operation-rule': 'Each operation takes the larger value and subtracts the smaller one from it. If the two values are equal, either one can be reduced, and the other becomes the smaller value. The operation count goes up by one each time.',
  'larger-minus-smaller': 'The rule never changes: find the larger value, subtract the smaller from it, and count the operation. Only the larger value moves, so the smaller one stays put until the other catches up.',
  'repeat-until-zero': 'Keep applying the same rule while both values are above 0. The loop stops as soon as one value is 0, because then no further subtraction is defined.',
  'run-of-subtractions': 'Several operations in a row can subtract the same smaller value. Those repeated steps are one division in disguise, which is the idea behind a faster method.',
  'unit-simulation': 'Simulate every subtraction exactly as the statement describes. This is simple and correct, but a pair like 1 and 60 needs 60 separate operations.',
  'division-batching': 'Replace a run of identical subtractions with one division: the quotient is how many times the smaller value fits, and the remainder is what is left. This skips the repeats.',
  'recursive-remainder': 'Applying division repeatedly is the Euclidean pattern. It reaches the same count as simulation, with far fewer steps for large imbalanced pairs.',
  'chosen-strategy': 'Simulate the operations directly. The visualizer caps values at 60, so each run is short, and every step is visible. The division method is noted as the faster alternative.',
  start: 'The trace begins with the two values as given. Neither is 0 unless the input says so, so the loop is entered.',
  step: 'One operation: the larger value loses the smaller one, and the count goes up by one. The pair shown is the state after this operation.',
  done: 'The loop has ended because one value is 0. The operation count at this point is the answer.',
  walkthrough: 'The full walkthrough replays every operation of the trace in order, so you can follow the count to the answer.',
}

const EDGE = {
  'edge-zero-first': () => {
    const { num1, num2 } = edgeExamples.zeroFirst
    return `Example [${num1}, ${num2}]: the first value is already 0, so the loop never runs. The answer is ${buildTrace({ num1, num2 }).result}. A zero value ends the count before any operation.`
  },
  'edge-zero-second': () => {
    const { num1, num2 } = edgeExamples.zeroFirst
    const swapped = { num1: num2, num2: num1 }
    return `Example [${swapped.num1}, ${swapped.num2}]: the same pair with the zero in the second position. The answer is ${buildTrace(swapped).result}. Position does not matter, only whether a value is 0.`
  },
  'edge-both-zero': () => {
    const { num1, num2 } = edgeExamples.bothZero
    return `Example [${num1}, ${num2}]: both values start at 0. The answer is ${buildTrace({ num1, num2 }).result}, since no operation can run.`
  },
  'edge-equal': () => {
    const { num1, num2 } = edgeExamples.equal
    return `Example [${num1}, ${num2}]: equal values need only one subtraction, which makes one value 0. The answer is ${buildTrace({ num1, num2 }).result}.`
  },
  'edge-divisor-run': () => {
    const { num1, num2 } = edgeExamples.divisorRun
    return `Example [${num1}, ${num2}]: the smaller value 3 is subtracted from 12 several times in a row. The answer is ${buildTrace({ num1, num2 }).result}, one per subtraction.`
  },
  'edge-unit-step': () => {
    const { num1, num2 } = edgeExamples.unitStep
    return `Example [${num1}, ${num2}]: the value 1 is subtracted from 60 again and again. The answer is ${buildTrace({ num1, num2 }).result}, the longest run for this cap, and why the division shortcut matters.`
  },
  'edge-largest-value': () => {
    const { num1, num2 } = edgeExamples.largest
    return `Example [${num1}, ${num2}]: both values are large, but the count is still small. The answer is ${buildTrace({ num1, num2 }).result}. Size alone does not set the count; the pattern of subtractions does.`
  },
  'edge-invalid-input': () => {
    let message = 'The input check rejects this case.'
    try { parseInput('[1,61]') } catch (error) { message = error.message }
    return `A value above 60, such as [1,61], is not accepted. ${message} The check runs before any step, so no trace is drawn.`
  },
}

// Implementation scenes draw their beats from the trace frames whose kind or phase matches the scene id.
const FRAME_SCENES = new Set(['start', 'step', 'done'])

// One beat per matching frame for the implementation scenes; a text or example beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (FRAME_SCENES.has(scene.id)) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.kind === scene.id || frame.phase === scene.id)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${TEXT[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `No frame of this kind happens for the current input. ${TEXT[scene.id]}` }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id]() }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
