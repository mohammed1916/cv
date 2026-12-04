// Scene-to-beat mapping for the guided story. Pure JS, no JSX, so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching ranges. They are our own examples, not taken from any problem statement.
export const edgeExamples = {
  single: 'D4:D4',
  row: 'B3:D3',
  column: 'E1:E9',
  fullWidth: 'A1:F2',
  lastRow: 'C9:D9',
  block: 'A1:B2',
}

// Corner fields and the emitted cell names for an authored range.
export function cornersOf(range) {
  return parseInput(range)
}

export function cellsFor(range) {
  return buildTrace(parseInput(range)).result
}

// Implementation scenes map to trace phases. Each beat is one trace frame with that phase.
const TRACE_PHASE = {
  'trace-corners': 'corners',
  'trace-walk': 'walk',
  'trace-done': 'done',
}

const PHASE_NOTE = {
  corners: 'The corners are read first, before any cell is named.',
  walk: 'The walk adds one cell per inner step, column by column.',
  done: 'The walk is finished, so the list is returned as the answer.',
}

const TRACE_FALLBACK = 'This step has no trace frame for the current input, so there is nothing to draw yet.'

const EDGE = {
  'edge-single-cell': { example: 'single', text: 'When both corners name the same cell, the range is that single cell. Each loop runs exactly once, so the list has one entry.' },
  'edge-one-row': { example: 'row', text: 'When the two row digits match, every column in the range shares one row. The outer loop still visits each column, so the cells come out in column order.' },
  'edge-one-column': { example: 'column', text: 'When the two column letters match, the range is a single column. The inner loop runs down every row from the top corner to the bottom corner.' },
  'edge-full-width': { example: 'fullWidth', text: 'A range can span the widest column the visualization supports, which is F here. Every column still gets the same row loop, so the work grows with the area.' },
  'edge-last-row': { example: 'lastRow', text: 'The row digit 9 is a valid endpoint, and it is handled like any other digit. The inner loop stops when it passes the bottom corner.' },
  'edge-square': { example: 'block', text: 'A two by two block has four cells. The walk emits both rows of the first column before it moves to the second column.' },
}

const TEXT = {
  'input-output': 'The input is a range written as two corners, such as A1:C2, with one column letter and one row digit at each corner. The output is the list of every cell inside that rectangle, with both corners included.',
  'rule-column-major': 'The output is ordered column by column, not row by row. Within each column the cells run from the top row to the bottom row. Both corners appear in the list.',
  'edge-reversed-corners': 'The first corner must be above and to the left of the second, so a range written as C3:A1 is rejected before any step runs. The parser says which corner is out of place.',
  'edge-bad-format': 'Each corner must be one capital letter and one digit from 1 to 9. Lowercase letters or a two-digit row are rejected before the trace starts.',
  'corners-decode': 'The text has five fixed positions: a letter, a digit, a colon, a letter and a digit. Reading them by position gives the first column, the first row, the last column and the last row.',
  'two-loops': 'Nested loops describe a rectangle directly. The outer loop walks the columns and the inner loop walks the rows of each column. Each pass of the inner loop emits one cell.',
  'column-order': 'Putting the column loop outside is what matches the required order. All of column A is emitted before any of column B, and each column is emitted from top to bottom.',
  'grid-filter': 'Build every cell of a large sheet and keep only the ones inside the two corners. This is correct, but it does far more work than the range needs when the range is small.',
  'row-major-sort': 'Walk the rows first and then sort the list by column letter and row number. The sort is extra work, because the loop order already produces the required sequence.',
  'offset-fill': 'Count the columns and rows, then build each cell from an offset in the top-left corner. It is close to the chosen method, but the arithmetic adds steps that nested loops already handle.',
  'chosen-strategy': 'Use nested loops with the column loop outside and the row loop inside. Each output cell costs one append, so the time is proportional to the area of the range.',
}

// One beat per trace frame for the implementation scenes, a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    const steps = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_NOTE[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: TRACE_FALLBACK }]
  }
  if (EDGE[scene.id]) {
    const { example, text } = EDGE[scene.id]
    const range = edgeExamples[example]
    return [{ title: scene.title, narration: `${text} For ${range}, the result is ${cellsFor(range).join(', ')}.` }]
  }
  if (scene.id === 'expected-answer') {
    const cells = run?.result ?? cellsFor(edgeExamples.block)
    return [{ title: scene.title, narration: `For the current range the answer has ${cells.length} cells. It starts at ${cells[0]} and ends at ${cells[cells.length - 1]}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
