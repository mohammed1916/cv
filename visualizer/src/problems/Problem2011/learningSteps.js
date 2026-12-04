// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
export const edgeExamples = {
  singleUp: ['X++'],
  singleDown: ['X--'],
  decrements: ['--X', 'X--', '--X'],
  cancel: ['++X', 'X--'],
  mixedPosition: ['X++', '++X', '--X'],
  longRun: [...Array(60).fill('X++'), ...Array(40).fill('--X')],
}

const sign = op => (op.includes('+') ? 1 : -1)
const signWord = op => (op.includes('+') ? 'plus' : 'minus')
const valueAfterEach = ops => buildTrace(ops).frames.filter(f => f.phase === 'op').map(f => f.snapshot.x)
const finalOf = ops => buildTrace(ops).result

const IMPLEMENTATION = new Set(['start', 'op', 'done'])

// Narration for one trace frame. Two to four sentences: the frame's own message plus what it means.
function frameNarration(frame) {
  const { snapshot } = frame
  if (frame.phase === 'start') return [
    'X starts at 0 before any operation is read.',
    'Nothing has been applied yet, so the value is the starting value.',
  ].join(' ')
  if (frame.phase === 'op') {
    const op = snapshot.ops[snapshot.index]
    const delta = sign(op)
    return [
      `Operation ${snapshot.index + 1} is ${op}.`,
      `Its middle character is ${signWord(op)}, so X changes by ${delta > 0 ? '+1' : '-1'}.`,
      `X is now ${snapshot.x}.`,
    ].join(' ')
  }
  return [
    `All ${snapshot.ops.length} operations have been applied.`,
    `The final value of X is ${snapshot.x}.`,
  ].join(' ')
}

// Edge-case scenes: one authored input (or a rejected input) per scene, with the answer it produces.
function edgeBeat(scene) {
  const show = ops => JSON.stringify(ops)
  switch (scene.id) {
    case 'edge-one-increment':
      return [`The smallest valid list is ${show(edgeExamples.singleUp)}.`,
        `It changes X from 0 to ${finalOf(edgeExamples.singleUp)}.`,
        'With no earlier operations to combine, the single increment is the whole answer.']
    case 'edge-one-decrement':
      return [`The list ${show(edgeExamples.singleDown)} has one decrement.`,
        `X becomes ${finalOf(edgeExamples.singleDown)}.`,
        'Negative values are ordinary results, not errors.']
    case 'edge-all-decrements':
      return [`Every operation in ${show(edgeExamples.decrements)} lowers X.`,
        `X ends at ${finalOf(edgeExamples.decrements)}.`,
        'A list with only decrements gives a negative answer.']
    case 'edge-cancel':
      return [`The list ${show(edgeExamples.cancel)} holds one increment and one decrement.`,
        `They cancel, so X ends at ${finalOf(edgeExamples.cancel)}.`,
        'Each operation still counts once; cancellation is just the sum of +1 and -1.']
    case 'edge-operator-position':
      return [`${show(edgeExamples.mixedPosition)} mixes ++X, X++ and --X.`,
        `Both ++X and X++ contain a plus, and the result is ${finalOf(edgeExamples.mixedPosition)}.`,
        '--X works the same way with a minus, so the position of the operator does not matter.']
    case 'edge-max-length':
      return ['The input may hold up to 100 operations.',
        `This example has 60 increments and 40 decrements, so X ends at ${finalOf(edgeExamples.longRun)}.`,
        'Each operation is handled once, so the work grows linearly with the list.']
    case 'edge-empty-rejected':
      return ['The list must contain at least one operation.',
        'An empty array is rejected before the trace starts, so there is no value to report.',
        'Valid lists have 1 to 100 operations.']
    case 'edge-malformed-rejected':
      return ['Only the four spellings ++X, X++, --X and X-- are accepted.',
        'A token such as X+ is rejected before the trace starts.',
        'The check keeps the middle-character rule from reading unexpected input.']
    case 'sign-decides':
      return ['Every operation is three characters, and the sign is always at index 1.',
        'So X++ and ++X both put a plus in the middle, while --X and X-- both put a minus there.',
        'Reading that one character is enough to choose the change.']
    case 'one-running-value':
      return ['X starts at 0 and only one number is kept.',
        `For ${show(['X++', 'X++', '--X'])}, the value after each operation is ${valueAfterEach(['X++', 'X++', '--X']).join(', ')}.`,
        'No list of intermediate results needs to be stored.']
    case 'order-does-not-matter':
      return [`${show(edgeExamples.mixedPosition)} gives ${finalOf(edgeExamples.mixedPosition)}.`,
        'Moving the operator before or after X changes nothing about the arithmetic.',
        'Only the middle character is read.']
    case 'literal-table':
      return ['Another method compares each string with a table of the four spellings.',
        'It gives the same answer as the middle-character check.',
        'It has more cases to keep in step with the input rules, so it is harder to verify.']
    case 'count-both-signs':
      return ['Count the pluses and the minuses separately, then subtract the minus count from the plus count.',
        `For ${show(['X++', '--X', 'X++'])}, there are 2 pluses and 1 minus, which gives ${finalOf(['X++', '--X', 'X++'])}.`,
        'This is correct too, but it keeps two counters where one value is enough.']
    case 'simulate-running-value':
      return ['Apply each operation to one running value as it is read.',
        'The method needs only one integer, and the trace can show every intermediate value.',
        'It is the approach used by this visualization.']
    case 'chosen-strategy':
      return ['Use the middle character to choose plus or minus, then update one integer per operation.',
        'Each operation is read once and the state is a single number.',
        'That gives O(n) time and O(1) extra space.']
    default:
      return null
  }
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(step => ({ title: scene.title, narration: frameNarration(step), step }))
  }
  const sentences = edgeBeat(scene)
  if (sentences) return [{ title: scene.title, narration: sentences.join(' ') }]
  if (scene.id === 'input-output') return [{ title: scene.title, narration: 'The input is a JSON array of 1 to 100 operation strings. The output is the integer value of X after all of them.' }]
  if (scene.id === 'expected-answer') return [{ title: scene.title, narration: `For the current input, the answer is ${run ? run.result : 'not yet computed'}.` }]
  return [{ title: scene.title, narration: scene.title }]
}

// Validate a raw text input the same way the visualizer does; exported for tests and scene copy.
export { parseInput }
