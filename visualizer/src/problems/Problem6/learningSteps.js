// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Six authored inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
// Each entry is one (s, numRows) pair. The expected reading is worked out in the comment beside it.
export const edgeExamples = [
  { id: 'one-row', s: 'RIVERBED', numRows: 1 },        // one row: the reading is s itself
  { id: 'short-input', s: 'Q', numRows: 9 },           // one character, many rows: still s itself
  { id: 'rows-equal', s: 'LIGHT', numRows: 5 },        // rows equal length: every character gets its own row, still s
  { id: 'two-rows', s: 'NORTHWIND', numRows: 2 },      // reading: NRHID + OTWN
  { id: 'punctuation', s: 'a,b.c,d.e', numRows: 3 },   // reading: ace + ,.,. + bd
  { id: 'four-rows', s: 'ABCDEFGHIJKL', numRows: 4 },  // reading: AG + BFHL + CEIK + DJ
]

// The example beside each edge scene, looked up by scene id.
const EDGE_EXAMPLE = {
  'edge-one-row': 'one-row',
  'edge-single-char': 'short-input',
  'edge-rows-exceed': 'short-input',
  'edge-rows-equal': 'rows-equal',
  'edge-two-rows': 'two-rows',
  'edge-punctuation': 'punctuation',
  'edge-four-rows-bounce': 'four-rows',
}

// The trace phase each implementation scene shows. Frames of other phases are never narrated there.
const IMPLEMENTATION_PHASE = {
  'impl-early-return': 'early_return',
  'impl-setup': 'setup',
  'impl-place': 'place',
  'impl-turn': 'turn',
  'impl-advance': 'advance',
  'impl-done': 'done',
}

// Plain-text beats for the scenes that do not replay the trace. Each is two to four sentences.
const TEXT = {
  'input-output': 'The input is a string s and a number numRows, given on two lines. The output is one string: the characters of s written in a zigzag over numRows rows, then read row by row from top to bottom. Only the reading order changes, never the characters themselves.',
  'expected-answer': 'For the current input, the answer is the zigzag reading of s. Each character keeps its identity, so the output has the same length and the same letters as s, arranged in a new order.',
  'zigzag-rule': 'Picture the characters written one at a time, moving down a column of rows and then up a diagonal. When the cursor reaches the top or the bottom row, it turns around. The row each character lands in decides where it appears in the output.',
  'edge-one-row': 'With one row, the zigzag has nowhere to go: every character lands in the same row in the same order. The answer is s itself, so the method returns it directly. Example: RIVERBED with numRows 1 gives RIVERBED.',
  'edge-single-char': 'A single character is the shortest valid input. With numRows of nine, there are far more rows than characters, so the zigzag never leaves the top row. Example: Q with numRows 9 gives Q.',
  'edge-rows-exceed': 'When numRows is at least the length of s, the cursor never has to turn around before the string ends, so the zigzag never reorders anything. The method returns s before it builds any buckets. The same shortcut also covers the case of one row.',
  'edge-rows-equal': 'When numRows equals the length of s, the cursor still never wraps around, so the order stays the same. The shortcut uses a greater-than-or-equal test, so this case is covered by the same branch. Example: LIGHT with numRows 5 gives LIGHT.',
  'edge-two-rows': 'With two rows, there are no middle rows: the cursor goes down, then up, then down again on every step. Even indexes go to row 0 and odd indexes go to row 1. Example: NORTHWIND with numRows 2 reads NRHID then OTWN, giving NRHIDOTWN.',
  'edge-punctuation': 'Commas and periods are ordinary characters in this problem. They are placed and read exactly like letters, so they only change position. Example: a,b.c,d.e with numRows 3 reads ace, then ,.,., then bd, giving ace,.,.bd.',
  'edge-four-rows-bounce': 'With four rows, the cursor bounces at both the top row and the bottom row. Rows 1 and 2 are passed on both the way down and the way up. Example: ABCDEFGHIJKL with numRows 4 reads AG, BFHL, CEIK, DJ, giving AGBFHLCEIKDJ.',
  'edge-empty': 'The input must contain at least one character, so an empty string is rejected before any step runs. There is no reading to build from nothing. The check guards the zigzag loop, which expects one or more characters.',
  'intuition-zigzag-path': 'Think of a cursor that walks the rows: it writes a character, moves one row, writes the next character, and repeats. The path looks like a zigzag across the page. Each character simply goes to the row where the cursor is at that moment.',
  'intuition-turn-at-edges': 'The cursor only needs one fact to know where to go next: its direction. It moves down, and when it hits the top it turns down, and when it hits the bottom it turns up. Between those edges the direction stays the same.',
  'intuition-rows-then-join': 'Once every character has a row, the output is just the rows read top to bottom. Each row already holds its characters in the order they were written. Joining the rows finishes the answer without any further work.',
  'alt-grid': 'A full grid would write every character in a numRows-by-length table, leaving most cells blank, then read the filled cells row by row. It is clear to draw, but it stores many empty cells. Its time is about numRows times the length.',
  'alt-period-formula': 'The zigzag repeats every 2 times (numRows minus 1) characters. For each row, a formula picks the indexes that land there, such as row 0 at multiples of the period. This avoids a simulated cursor but needs careful edge handling for the first and last rows.',
  'alt-row-buckets': 'Keep one string per row and append each character to the row the cursor is on. Track the cursor and its direction, and join the strings at the end. This is the simplest method that keeps the zigzag order, and it needs only one pass over s.',
  'chosen-strategy': 'Use row buckets with a cursor and a direction. Each character is appended once, the direction flips at the top and bottom rows, and the buckets are joined at the end. This reads the string once and keeps the code short.',
  'impl-early-return-missing': 'This input has enough rows, or only one row, so the early return handles it and no zigzag steps run.',
}

// Frames of a trace phase, each narrated as its reason followed by the step's own message.
function phaseBeats(scene, run) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  const steps = run.frames.filter(frame => frame.phase === phase)
  if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message ?? ''}`.trim(), step }))
  return [{ title: scene.title, narration: TEXT['impl-early-return-missing'] }]
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASE[scene.id]) {
    if (!run) return []
    return phaseBeats(scene, run)
  }
  const example = EDGE_EXAMPLE[scene.id]
  if (example) {
    const found = edgeExamples.find(item => item.id === example)
    const trace = found ? buildTrace({ s: found.s, numRows: found.numRows }) : null
    return [{ title: scene.title, narration: TEXT[scene.id], example: found, result: trace?.result ?? null }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
