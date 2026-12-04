// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are chosen for this explanation, not copied from any statement.
export const edgeExamples = {
  zero: 0,
  one: 1,
  three: 3,
  eight: 8,
  largeMultiple: 999999,
  maxDomain: 1000000,
}

const answerOf = num => buildTrace({ num }).result
const describe = list => (list.length ? `${list.join(', ')}` : 'an empty list')

const PHASE_TEXT = {
  check: 'The first operation tests whether the total is divisible by three.',
  build: 'The second operation sets the middle value to the total divided by three, then takes one neighbour on each side.',
  done: 'The last operation returns the answer for this total.',
}

// Implementation scenes draw their beats from the trace frames of one phase each.
const SCENE_PHASE = {
  'check-divisible': 'check',
  'build-triple': 'build',
  'return-result': 'done',
}

const TEXT = {
  'input-output': 'The input is one non-negative integer num, at most 1,000,000 in this visualizer. The output is three consecutive integers whose sum is num, or an empty list when no such triple exists.',
  'expected-answer': 'The answer depends only on num modulo three. A multiple of three gives one triple, and any other total gives an empty list.',
  'divisibility-rule': 'Three consecutive integers are x - 1, x and x + 1. Their sum is 3x, so a triple exists exactly when num is a multiple of three, and the middle value is num / 3.',
  'edge-non-multiple': `For 8, the remainder mod 3 is 2, so no integer x makes 3x equal 8. The answer is ${describe(answerOf(edgeExamples.eight))}, and the visualizer stops at the divisibility check.`,
  'edge-zero': `For 0, the middle value is 0 and the neighbours are -1 and 1. The answer is ${describe(answerOf(edgeExamples.zero))}, so a negative neighbour is valid.`,
  'edge-one': `For 1, the remainder mod 3 is 1, so there is no triple. The answer is ${describe(answerOf(edgeExamples.one))}.`,
  'edge-three': `For 3, the middle value is 1 and the triple is 0, 1, 2. The answer is ${describe(answerOf(edgeExamples.three))}, the smallest positive multiple of three.`,
  'edge-large-multiple': `For 999999, the middle value is 333333. The answer is ${describe(answerOf(edgeExamples.largeMultiple))}, so the same rule applies at large values.`,
  'edge-max-domain': `For 1000000, the remainder mod 3 is 1, so the answer is ${describe(answerOf(edgeExamples.maxDomain))}. The largest value the visualizer accepts still follows the divisibility rule.`,
  'edge-negative-input': 'A negative total is outside the visualizer domain, so the input check rejects it before any step runs. The divisibility rule is only defined here for non-negative totals.',
  'edge-non-integer-input': 'A value such as 1.5 is not an integer, so the input check rejects it. Only whole numbers can be the sum of three integers.',
  'middle-value': 'Three consecutive integers have a fixed centre: the middle one. The total is three times that middle value, so knowing the total fixes the whole triple.',
  'three-sum-identity': 'The neighbours cancel: (x - 1) + x + (x + 1) = 3x. Every consecutive triple has this shape, so the sum is always a multiple of three.',
  'divisibility-check': 'Because the sum is 3x, a total that leaves a remainder of 1 or 2 mod 3 cannot be reached. The remainder check is therefore the whole existence test.',
  'try-every-start': 'One approach tries each starting integer and adds three consecutive values. It is correct but slow, because the search space grows with the range of possible starts.',
  'middle-from-sum': 'The direct approach divides the total by three and reads the neighbours from the result. It needs one division and one remainder check, so the work does not grow with the input size.',
  'parity-shortcut': 'Checking whether the total is odd or even does not decide the question. Three consecutive integers can sum to an odd or an even total, so only the remainder mod three is the right test.',
  'chosen-strategy': 'Check num mod 3 first. If it is zero, set x to num / 3 and return x - 1, x and x + 1; otherwise return an empty list.',
}

// Phase-aware beats for the three implementation scenes. The scene shows the frames of one trace phase.
export function getLearningSteps({ scene, run }) {
  const phase = SCENE_PHASE[scene.id]
  if (phase) {
    const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${PHASE_TEXT[phase]} This input does not reach this operation.` }]
  }
  if (scene.id === 'input-output' && run) {
    return [{ title: scene.title, narration: `For num = ${run.input.num}, the visualizer returns ${describe(run.result)}. ${TEXT['input-output']}` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `For num = ${run.input.num}, the expected answer is ${describe(run.result)}. ${TEXT['expected-answer']}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
