// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are not taken from any problem statement.
export const edgeExamples = {
  empty: '',
  threeLetter: '5',
  fourLetter: '7',
  pair: '38',
  fullLength: '2789',
  repeated: '22',
}

// Combinations for an example, from the same trace the visualizer runs.
export function combinationsFor(digits) {
  return buildTrace(digits).result
}

const FRAME_PHASES = {
  'start-empty-path': 'init',
  'choose-letter': 'choose',
  'record-combination': 'record',
  'undo-letter': 'unchoose',
  'return-result': 'done',
}

const TEXT = {
  'input-output': 'The input is a string of digits from 2 to 9, with at most four digits. The output is every letter combination that the keypad could spell, with one letter taken from each digit in order. The order of the output follows the order of the letters on the keypad.',
  'expected-answer': 'The answer is a list of strings. Each string has exactly one letter for each digit in the input. For an empty input, the answer is an empty list.',
  'one-letter-rule': 'Every digit contributes exactly one letter to each combination. Letters from different digits are never skipped or doubled. A combination is complete only when it has one letter for each digit.',
  'edge-empty': 'With no digits there is nothing to choose, so the answer is the empty list. The visualizer treats this as an answer with zero combinations. Nothing is recorded during the search.',
  'edge-single-three-letter': 'A single digit with three letters gives one combination per letter. The digit 5 maps to j, k and l, so the answer has three strings. Each is one letter long.',
  'edge-single-four-letter': 'The digit 7 maps to four letters, so a single digit can already produce four combinations. The count follows the number of letters on that key, not the digit value. Each combination is still one letter long.',
  'edge-two-digits': 'Two digits multiply their letter choices, so the digits 3 and 8 with three letters each give 3 × 3 = 9 combinations. The first letter is fixed while the second letter runs through its whole list. Each combination has exactly two letters.',
  'edge-four-digits': 'Four digits give the largest allowed search. Every digit can add up to four letters, so the answer can contain many strings. The search still records one string per complete path and no others.',
  'edge-repeated-digit': 'A repeated digit is still a separate position. The digits 2 and 2 each choose from a, b and c, so the pair gives nine combinations rather than three. Each position makes its own choice.',
  'edge-digit-too-long': 'The problem allows at most four digits. A longer input is rejected before the search starts, so the search never runs. The visualizer shows the rule instead of computing an answer.',
  'edge-invalid-digit': 'Only the digits 2 through 9 have letters on this keypad. The digits 0 and 1 have no letters, so the input is rejected before the search starts. The visualizer reports which characters are allowed.',
  'digit-picks-letters': 'Each digit has its own list of letters, and the list does not depend on the other digits. The search asks, for position i, which letters the digit at that position offers. That single question is the whole decision at each level.',
  'path-as-prefix': 'A partial path is a prefix of a final answer, with one letter for each digit already chosen. When the prefix reaches the full length, it is a complete answer and can be recorded. Until then, the path keeps growing one letter at a time.',
  'undo-to-try-next': 'After one branch is fully explored, the last letter is removed from the path. That frees the position so the next letter for the same digit can be tried. Undoing the choice is what lets one path list be reused for every branch.',
  'extend-level-by-level': 'An alternative keeps a list of all prefixes. For each digit, every prefix is extended by each letter of that digit. The list grows level by level until it holds complete combinations.',
  'nested-loops': 'One nested loop per digit gives the same answer, but the code depends on the number of digits. The search would have to be rewritten for each input length. Recursion handles any length with one piece of code.',
  'copy-on-extend': 'Another alternative copies the current prefix at each branch instead of undoing a single shared path. This keeps every branch independent and simple to reason about. It costs extra copying at each level.',
  'chosen-strategy': 'The chosen approach is backtracking: extend the path one digit at a time, record when the path is complete, then undo the last letter. It needs only one shared path and does not copy prefixes. Each complete combination is produced exactly once.',
}

const EDGE_EXAMPLE = {
  'edge-empty': 'empty',
  'edge-single-three-letter': 'threeLetter',
  'edge-single-four-letter': 'fourLetter',
  'edge-two-digits': 'pair',
  'edge-four-digits': 'fullLength',
  'edge-repeated-digit': 'repeated',
}

// One beat per frame for the implementation scenes; a narrated text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = FRAME_PHASES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `This input never reaches the ${phase} step, so this scene has nothing to show.` }]
  }
  const exampleKey = EDGE_EXAMPLE[scene.id]
  if (exampleKey) {
    const digits = edgeExamples[exampleKey]
    const count = combinationsFor(digits).length
    const label = digits === '' ? 'the empty input' : `the digits "${digits}"`
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For ${label}, the answer has ${count} combination${count === 1 ? '' : 's'}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
