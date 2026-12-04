// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching examples for the requirement scenes. None of them is copied from a problem statement.
export const edgeExamples = {
  oneTransform: { s: 'abc', k: 1 },
  single: { s: 'a', k: 1 },
  twoDigit: { s: 'z', k: 2 },
  repeated: { s: 'zz', k: 3 },
  fixedPoint: { s: 'ab', k: 4 },
  shrink: { s: 'hello', k: 3 },
}

// Each requirement scene: which authored example it shows (if any), and the teaching text before the answer.
const EDGE = {
  'edge-one-transform': { example: 'oneTransform', text: 'With k = 1 there is only one transform, so the digit sum is taken once and never repeated. The letters become 1 2 3, and their digit sum is 6.' },
  'edge-single-letter': { example: 'single', text: 'The letter a has position 1, so the digit string is just 1. A single digit is its own digit sum, so the first transform leaves it unchanged.' },
  'edge-two-digit-position': { example: 'twoDigit', text: 'The letter z has position 26, and both of its digits stay in the string as 2 and 6. Their sum is 8, and a second transform leaves 8 unchanged.' },
  'edge-repeated-letters': { example: 'repeated', text: 'Two z letters give the digit string 2626, whose digit sum is 16. The second transform reduces 16 to 7, and the third leaves 7 unchanged.' },
  'edge-fixed-point': { example: 'fixedPoint', text: 'The letters a and b give 12, whose digit sum is 3. Once the value is the one-digit 3, every later transform keeps it at 3.' },
  'edge-shrink': { example: 'shrink', text: 'Hello gives the digit string 85121215, whose digit sum is 25. The next transform reduces 25 to 7, and the last transform keeps the one-digit 7.' },
  'edge-empty': { example: null, text: 'An empty string is rejected before any trace starts. The input must have between 1 and 12 lowercase letters, so there is no digit string to sum.' },
  'edge-k-limit': { example: null, text: 'The visualizer accepts k from 1 to 6, which keeps the trace short enough to read every frame. A larger k is rejected by the input check before a trace is built.' },
}

// The example behind a requirement scene, with its answer, for the scene to display.
export function exampleFor(sceneId) {
  const key = EDGE[sceneId]?.example
  if (!key) return null
  const input = edgeExamples[key]
  return { ...input, result: buildTrace(input).result }
}

// Teaching text for the problem, intuition, alternative and selection scenes.
const TEXT = {
  'input-output': 'The input is a string s of 1 to 12 lowercase letters and an integer k from 1 to 6. The output is one integer: the value after converting the letters to digits and applying k digit-sum transforms.',
  'letters-to-digits': 'Each letter becomes its alphabet position, so a is 1 and z is 26. Writing these positions one after another gives one long digit string, and a two-digit position keeps both of its digits.',
  'digit-sum-step': 'A digit sum adds the decimal digits of a number, so 26 becomes 8 and 1945 becomes 19. Each transform replaces the current value with its digit sum, which is never larger than the value itself.',
  'repeat-k': 'The problem asks for k transforms, so the same digit-sum step runs in a loop k times. Once the value has one digit, further transforms cannot change it.',
  'string-digits': 'Build the digit string once, then add its characters as digits. This is easy to read, and the trace shows each intermediate value as a plain number.',
  'arithmetic-digit-sum': 'Read each digit with the remainder after division by 10 and integer division by 10, instead of converting to text. This avoids string conversion in the repeated steps, but the letter step still needs the positions.',
  'stop-early': 'Once a transform returns a one-digit value, every later transform returns that same value, so a solver could stop there. The visualized solver still runs all k transforms, so each one can be shown.',
  'chosen-strategy': 'Build the digit string once, sum its digits, then repeat the digit sum k - 1 more times. The trace follows the same three stages: convert, transform, and result.',
}

const PHASE_SENTENCE = {
  convert: 'Each letter is replaced by its alphabet position, so the positions are joined into one digit string before any addition happens.',
  transform: 'The digits of the current value are added together, and the next transform works on that new sum.',
  done: 'After k transforms the value is final, and that value is the answer.',
}

// Implementation scenes: one beat per trace frame of the matching phase.
// Edge scenes: fixed text plus the answer of their authored example.
// Other scenes: text, or the example run's input and answer when a run is given.
export function getLearningSteps({ scene, run }) {
  const edge = EDGE[scene.id]
  if (edge) {
    const example = exampleFor(scene.id)
    const narration = example ? `${edge.text} For s = "${example.s}" and k = ${example.k}, the answer is ${example.result}.` : edge.text
    return [{ title: scene.title, narration }]
  }
  if (PHASE_SENTENCE[scene.id]) {
    const frames = run ? run.frames.filter(frame => frame.phase === scene.id) : []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_SENTENCE[scene.id]}`, step }))
    return [{ title: scene.title, narration: PHASE_SENTENCE[scene.id] }]
  }
  if (scene.id === 'expected-answer') {
    if (!run) return [{ title: scene.title, narration: 'The answer is the value after the last transform. It depends only on the digit string built from s and on k.' }]
    return [{ title: scene.title, narration: `For s = "${run.input.s}" and k = ${run.input.k}, the answer is ${run.result}. It depends only on the digit string built from s and on k.` }]
  }
  if (scene.id === 'input-output' && run) {
    return [{ title: scene.title, narration: `${TEXT['input-output']} This run uses s = "${run.input.s}" and k = ${run.input.k}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
