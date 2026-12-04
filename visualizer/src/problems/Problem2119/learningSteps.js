// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are chosen for this lesson, not copied from any problem statement.
export const edgeExamples = {
  singleDigit: 7,
  internalZeros: 9009,
  trailingZero: 4090,
  trailingRun: 3000,
  upperBound: 1000000,
  longRun: 987654,
}

// Both reversal results for one number, taken from the same trace the visualizer draws.
export function reversalSummary(num) {
  const run = buildTrace({ num })
  const once = run.frames.find(frame => frame.phase === 'first').output
  const twice = run.frames.find(frame => frame.phase === 'second').output
  return { num, once, twice, result: run.result }
}

// Edge-case scenes that show one authored input: the note explains why that input behaves as it does.
const EXAMPLE_SCENES = {
  'edge-single-digit': { input: edgeExamples.singleDigit, note: 'A single nonzero digit has no other digit to move, so both reversals return it unchanged.' },
  'edge-no-trailing-zero': { input: edgeExamples.longRun, note: 'No digit is zero, so every digit survives both reversals in the same order.' },
  'edge-trailing-zero-lost': { input: edgeExamples.trailingZero, note: 'The one trailing zero becomes a leading zero in the first reversal and is dropped.' },
  'edge-internal-zeros': { input: edgeExamples.internalZeros, note: 'The zeros between the nonzero digits are not trailing, so they are kept by both reversals.' },
  'edge-trailing-zeros-run': { input: edgeExamples.trailingRun, note: 'Both trailing zeros become leading zeros and disappear, leaving only the digit 3.' },
  'edge-upper-bound': { input: edgeExamples.upperBound, note: 'Six trailing zeros disappear at once, so the first reversal already loses most of the number.' },
}

// Authored narration for the text-only scenes. Each beat is two to four sentences.
const TEXT = {
  'input-output': 'The input is one whole number that the visualizer accepts from 0 to 1000000. The output is true when reversing the digits twice gives back the original number, and false otherwise. Only the decimal digits matter, not the number’s size.',
  'reversal-rule': 'Reversing digits reads the number from its last digit to its first. A trailing zero therefore becomes the first digit of the reversed value, where it adds nothing and is dropped. Only the original trailing zeros can disappear, because every other digit is read and written.',
  'edge-zero': 'Zero has no digits to read, so the first reversal leaves it at zero. The second reversal does the same. Zero therefore comes back unchanged, and the answer is true.',
  'edge-two-digit-zero': 'Take a two-digit number that ends in zero, such as 10. The trailing zero becomes a leading zero in the first reversal and disappears, leaving 1. Reversing 1 gives 1, which does not equal 10, so the answer is false.',
  'leading-zero-drop': 'Reversing reads the last digit first, so a trailing zero becomes the first digit of the reversed value. A leading zero adds nothing to a number’s value, so it is dropped. For 4090 the first reversal gives ' + reversalSummary(edgeExamples.trailingZero).once + ', which is shorter than the input.',
  'digits-survive': 'Every nonzero digit is read by the first reversal and written into the reversed value. The second reversal reads those digits again and restores their order. So the only digits that can be lost are the original trailing zeros.',
  'compare-original': 'The second result is compared with the original number. If they are equal, the double reversal restored the number. Any lost trailing zero makes the two numbers differ.',
  'full-simulation': 'Reverse the number with integer arithmetic, one digit at a time: take the last digit with a remainder, then divide by ten. Do the same to the result. This takes about one step per digit and keeps only a few integers, and it is the approach the visualizer traces.',
  'string-reversal': 'Convert the number to a string, reverse its characters, and parse the result back to a number, then repeat once. Parsing drops leading zeros the same way the arithmetic does. It is short to write, but each reversal creates new strings.',
  'trailing-zero-shortcut': 'The double reversal changes a number exactly when the number ends in zero, except for zero itself. So the check number % 10 !== 0 || number === 0 gives the same answer in constant time. It skips the digit-by-digit movement that the lesson is meant to show.',
  'chosen-strategy': 'Use full simulation because it follows the two reversals in the problem, so every intermediate value can be shown. Its work grows with the number of digits, which is at most seven here. The trailing-zero shortcut is a valid cross-check that the trace can be compared against.',
}

// Implementation scenes map to the trace phase they draw. The walkthrough scene is read from the full trace.
const PHASE_BY_SCENE = {
  'reverse-once': 'first',
  'reverse-twice': 'second',
  'compare-result': 'compare',
  'return-answer': 'done',
}

function reversalNarration(frame) {
  const which = frame.phase === 'first' ? 'The first reversal' : 'The second reversal'
  if (!frame.steps.length) return `${which} starts from ${frame.input}, which has no digits to read, so the reversed value stays ${frame.output}.`
  const digits = frame.steps.map(step => step.digit).join(', ')
  return `${which} reads ${frame.input} from its last digit to its first. The digits in read order are ${digits}. The reversed value is ${frame.output}, with leading zeros dropped.`
}

function frameNarration(frame, run) {
  if (frame.phase === 'first' || frame.phase === 'second') return reversalNarration(frame)
  if (frame.phase === 'compare') return `The compare step checks the second reversal, ${frame.output}, against the original ${frame.input}. ${frame.message}`
  return `The function returns ${run.result}. ${frame.message} It is the result of the comparison in the previous step.`
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  const example = EXAMPLE_SCENES[id]
  if (example) {
    const { once, twice, result } = reversalSummary(example.input)
    const narration = `${example.note} Input ${example.input} reverses to ${once}, then to ${twice}. The answer is ${result}.`
    return [{ title: scene.title, narration }]
  }
  const phase = PHASE_BY_SCENE[id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: frameNarration(frame, run), step: frame }))
    return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
  }
  if (id === 'expected-answer') {
    if (!run) return [{ title: scene.title, narration: 'The answer is true when the original number is zero or has no trailing zero, and false when a trailing zero would be lost.' }]
    return [{ title: scene.title, narration: `For the current input, the answer is ${run.result}. It is true only when the number is zero or does not end in zero, because only trailing zeros are lost.` }]
  }
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title }]
}
