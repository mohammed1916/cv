// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: 'x',
  allSame: 'lllll',
  noMatch: 'pq',
  evenCentre: 'xyyx',
  tie: 'pqpstst',
  digitsAndCase: '7aA7',
}

// The answer for an example, computed by the same trace the visualizer runs.
export function answerFor(text) {
  return buildTrace(text).result
}

const TEXT = {
  'input-output': 'The input is one string of letters and digits. The output is the longest contiguous piece of that string that reads the same forwards and backwards. The visualizer keeps the earliest piece when two pieces tie for longest.',
  'expected-answer': 'Every single character is already a palindrome, so the answer always has at least one character. The scene below shows the answer for the current input, and the walkthrough later explains how it was found.',
  'palindrome-rule': 'A palindrome reads the same from both ends. The answer must be a substring, so its letters must sit next to each other in the original string. Skipping letters is not allowed.',
  'intuition-ends-and-inside': 'A window is a palindrome when its two ends hold the same character and the window inside those ends is a palindrome too. The outside of the window does not matter. Checking the ends and then the inside is a small, repeatable test.',
  'intuition-grow-by-length': 'Windows of length two are decided by their two characters alone. Windows of length three or more need the answer for a shorter inner window. Growing the length one step at a time means every inner answer is ready when it is needed.',
  'intuition-remember-windows': 'Writing each palindrome window into a table makes the inner answer a lookup. The table holds one cell per pair of start and end positions. Later windows read the cells that were already filled in.',
  'alt-try-every-substring': 'One simple method tries every substring and checks whether it reads the same both ways. It is easy to trust, but there are about n squared substrings and each check can take n steps. The total work grows roughly with n cubed.',
  'alt-expand-from-centre': 'Every palindrome has a centre, either one letter or a gap between two letters. Expanding outwards from each centre while the ends match finds the longest palindrome there. This runs in about n squared time with only a few extra variables.',
  'alt-table-of-windows': 'The table method checks each window once and stores whether it is a palindrome. It uses n squared space, but each window is decided from one end test and one stored cell. This is the method the visualizer follows step by step.',
  'selection-table': 'The chosen strategy is the table method. It is simple to follow, every window is decided exactly once, and the best window is recorded as soon as a longer palindrome appears. The trace below uses this method.',
  'walkthrough-trace': 'This walkthrough plays the full trace for the current input, one operation at a time. Each beat shows the reason for the step and what it changed. The final beat returns the best window.',
  'edge-single-char': 'A one-character string is its own palindrome, so the answer is that character. The table has just one diagonal cell, and no window of length two or more is checked.',
  'edge-all-same': 'When every letter is the same, each window of every length is a palindrome. The table fills completely, and the longest window is the whole string. The earliest window of that length is returned.',
  'edge-no-match': 'When no two letters are equal, no window of length two or more can match at its ends. Only single characters count, so the first character is returned. The other windows are checked and rejected.',
  'edge-even-length': 'An even-length palindrome has no middle letter, so its centre is a pair of equal letters. The window of length two in the middle matches, and the next outer window is checked against it. The table handles even and odd lengths the same way.',
  'edge-whole-string': 'Here the whole input reads the same both ways, so the longest window spans every position. The final check of the outermost window finds its inside already marked, and the answer is the whole string.',
  'edge-tie': 'This input has two palindromes of length three, one starting at the first position and one later. The visualizer only replaces the best answer when a palindrome is strictly longer. So the earlier palindrome stays as the answer.',
  'edge-digits': 'Digits are ordinary characters for this problem, so a digit equals only the same digit. In this example the two sevens at the ends match, but the window between them does not, so the longest answer is one character.',
  'edge-case-sensitive': 'Upper and lower case letters are different characters, so a lower case a and an upper case A do not match. The same example as the digits case shows this: the a and the A never pair, so no window through them is a palindrome.',
}

// Text for implementation phases that have no frame for the current input (for example, no window of length two or more).
const NO_FRAME = {
  'impl-setup': 'The setup always runs, so this beat is shown for every input.',
  'impl-init': 'Every single character is marked, so this phase always has frames for a non-empty input.',
  'impl-check': 'This input has only one character, so no window of length two or more exists and nothing is checked.',
  'impl-mark': 'No window of length two or more passed both checks for this input, so no table cell is marked here.',
  'impl-best': 'No palindrome longer than one character was found, so the best answer never changes from the first character.',
  'impl-return': 'The return step always runs once the table is complete.',
}

function beatFor(scene, frame) {
  const narration = `${frame.why ?? ''} ${frame.message ?? ''}`.trim()
  return { title: scene.title, narration, step: frame }
}

// One beat per frame for trace scenes; a text beat otherwise. Edge-case beats show the answer for their authored example.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(frame => beatFor(scene, frame))
  }
  if (scene.source === 'algorithm-trace-filtered') {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.phase)
    if (steps.length) return steps.map(frame => beatFor(scene, frame))
    return [{ title: scene.title, narration: NO_FRAME[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: textFor(scene) }]
}

function textFor(scene) {
  const example = EDGE_EXAMPLE[scene.id]
  if (example) {
    const text = edgeExamples[example]
    return `${TEXT[scene.id]} For the example "${text}", the answer is "${answerFor(text)}".`
  }
  return TEXT[scene.id] ?? scene.title
}

// Which authored example each edge-case scene uses.
export const EDGE_EXAMPLE = {
  'edge-single-char': 'single',
  'edge-all-same': 'allSame',
  'edge-no-match': 'noMatch',
  'edge-even-length': 'evenCentre',
  'edge-whole-string': 'evenCentre',
  'edge-tie': 'tie',
  'edge-digits': 'digitsAndCase',
  'edge-case-sensitive': 'digitsAndCase',
}
