// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed example grids for the requirement edge-case scenes. Authored for this teaching page.
export const edgeExamples = {
  'edge-single-cell': [[1]],
  'edge-single-zero': [[0]],
  'edge-all-zeros': [[0, 0, 0], [0, 0, 0]],
  'edge-single-row': [[1, 1, 1, 1]],
  'edge-single-column': [[1], [1], [1]],
  'edge-zero-splits-run': [[1, 0, 1, 1]],
  'edge-tall-beside-short': [[1, 1], [1, 1], [0, 1]],
  'edge-full-square': [[1, 1], [1, 1]],
  'edge-maximum-grid': Array.from({ length: 6 }, () => [1, 1, 1, 1, 1, 1]),
}

// Implementation scenes map one scene to one trace phase.
const PHASE_SCENES = {
  'impl-setup': 'setup',
  'impl-heights': 'heights',
  'impl-extend': 'extend',
  'impl-count': 'count',
  'impl-done': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON array of rows, and every cell is 0 or 1. The answer is the number of submatrices whose cells are all 1.',
  'count-meaning': 'A submatrix is a block of rows and columns that touch each other with no gaps. Two blocks at different positions count separately, even when their shapes match.',
  'rule-contiguous': 'The rows of a submatrix must be consecutive, and so must its columns. A gap in either direction means the cells do not form one rectangle.',
  'why-fix-bottom': 'Every rectangle has exactly one bottom row, so counting by bottom row counts each rectangle once. Fixing that row first means the scan only has to look upward from it.',
  'why-heights': 'Whether a rectangle ending at this row can use a column depends on how many ones stack up in that column. Each column keeps one height, the run of ones that ends at the current row, so one number per column replaces a look back over the whole grid.',
  'why-min-caps': 'A rectangle that spans several columns can only be as tall as its shortest column. Taking the running minimum while widening to the left gives the tallest valid rectangle for each span.',
  'why-count-per-span': 'For a span whose minimum height is h, the rectangles with this bottom row have heights 1 up to h, which is h rectangles. Adding h to the total therefore covers every rectangle for that span.',
  'alt-brute-force': 'Try every pair of top and bottom rows and every pair of left and right columns, then check each block cell by cell. This is simple to write, but there are many blocks and each check reads many cells, so the work grows like rows cubed times columns cubed.',
  'alt-row-pairs': 'Fix a top row and a bottom row, then keep only the columns that are 1 in every row between them. A run of L kept columns holds L times (L plus 1) divided by 2 blocks, so each row pair costs time proportional to the number of columns. It is faster than brute force, but it still checks every pair of rows.',
  'alt-monotonic-stack': 'Treat each row as a histogram and use a stack of increasing heights to count its rectangles in one pass over the columns. The total work is proportional to the number of cells, which is the fastest of these options. It is harder to follow one operation at a time, so it teaches less well here.',
  'chosen-heights-sweep': 'The heights sweep is the approach this page traces. It counts each rectangle once with simple operations, and its cost of rows times columns squared is small for a grid of at most six by six. Every operation appears as one frame, so each number can be checked against the grid.',
}

const EDGE = {
  'edge-single-cell': 'The smallest grid is one cell. Its single value is 1, so that one cell is the only submatrix. The answer is 1.',
  'edge-single-zero': 'The one cell holds 0, so it contains no all-one rectangle. Its height is zero, so the widening stops at once. The answer is 0.',
  'edge-all-zeros': 'Every cell is 0, so every height stays at zero. No right edge can start a rectangle, and the total never grows. The answer is 0.',
  'edge-single-row': 'With one row, every height is 1 and the rectangles are plain runs of ones. A run of four ones has 1 plus 2 plus 3 plus 4 equal to 10 column spans. The answer is 10.',
  'edge-single-column': 'With one column, the only choice is how far down a rectangle reaches. Three stacked ones give 3 plus 2 plus 1 equal to 6 vertical rectangles. The answer is 6.',
  'edge-zero-splits-run': 'The zero in the middle breaks the row into two parts, and no rectangle can cross it. The left part is one cell, and the right pair of ones gives 3 rectangles. The answer is 4.',
  'edge-tall-beside-short': 'On the bottom row, the right column is three ones tall, but its left neighbour is 0. That neighbour caps the span at height 0, so widening stops there. Counting every bottom row gives a total of 12. The answer is 12.',
  'edge-full-square': 'A 2 by 2 block of ones has 3 row spans and 3 column spans. Each pair of a row span and a column span gives one rectangle, so 3 times 3 is 9. The answer is 9.',
  'edge-maximum-grid': 'A 6 by 6 grid of ones is the largest grid the visualizer accepts. It has 21 row spans and 21 column spans, so the count is 21 times 21. The answer is 441.',
}

export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: step.message, step }))
    return [{ title: scene.title, narration: 'This operation does not run for the current input.' }]
  }
  if (edgeExamples[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id] }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// The answer a fixed edge example produces, from the same trace the page uses.
export function edgeAnswer(id) {
  return buildTrace(edgeExamples[id]).result
}
