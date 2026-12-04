// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  oneRow: [[4, 9, 2, 7]],
  oneColumn: [[3], [8], [1]],
  singleCell: [[7]],
  zeros: [[0, 0, 0], [0, 0, 0]],
  penalty: [[10, 0, 0, 0], [0, 0, 0, 9]],
  large: [[100000, 100000], [100000, 100000]],
}

// The answer a scene describes, computed by the same trace the walkthrough uses.
export function answerFor(points) {
  return buildTrace({ points }).result
}

// Phase-by-phase explanation; each implementation scene draws its beats from trace frames of the matching phase.
const WHY = {
  left: 'Each cell keeps the better of its own score and its left neighbour’s carried score minus one.',
  right: 'The same carry runs from the right, so each column also sees the best arrival from the right side.',
  combine: 'Adding this row’s points to the better side gives the best total that can end in each column.',
  done: 'The answer is the largest total in the final row.',
}

const FALLBACK = {
  left: 'A single column has no cells to its left, so this input skips the left sweep.',
  right: 'A single column has no cells to its right, so this input skips the right sweep.',
  combine: 'This input has no row to combine.',
  done: 'The answer is the largest total in the final row.',
}

const TEXT = {
  'input-output': 'The input is a rectangular matrix of up to 5 rows and 6 columns, where each cell holds points from 0 to 100000. The output is the largest total you can collect by picking one cell per row. Moving between columns costs one point per column step between consecutive rows.',
  'expected-answer': 'The answer is the best total over all valid choices, so the solver must compare every way of picking one cell per row. It is a single number, not the chosen path. The walkthrough shows how that number is built row by row.',
  'row-carry': 'Each row only needs the best total that can arrive in each column from the row above. That single list summarizes every earlier choice, so the earlier rows never need to be revisited. The next row is built from this summary alone.',
  'two-sweeps': 'For a column, the best arrival from the left is the better of the left neighbour’s carried value minus one and the cell’s own value. The right side works the same way in reverse. Two passes cover every column.',
  'best-arrival': 'A cell’s best arrival is the larger of its left-side and right-side values. Adding its own points to that value gives the best total that ends in that column in this row.',
  'enumerate-paths': 'Trying every combination of one cell per row checks every answer, but the number of combinations grows exponentially with the number of rows. That is far too slow even for small grids.',
  'pairwise-columns': 'For each cell, compare it with every cell in the row above and subtract the column distance. This is correct and runs in about m times n squared steps. The two-sweep carry gives the same answer with one pass per side.',
  'single-sweep': 'A single left-to-right pass misses cells that are better reached from the right. Those cells need the right-side carry, so one direction is not enough.',
  'chosen-strategy': 'Keep one row of best totals, rebuild it from left and right carries for each new row, and add that row’s points. The work is linear in the number of cells, and it matches the quadratic comparison on every test input.',
}

const EDGE = {
  'edge-one-row': () => `With one row there is no move to pay for, so each cell scores only its own points. For the example row the answer is ${answerFor(edgeExamples.oneRow)}, the largest value in that row.`,
  'edge-one-column': () => `With one column every choice is forced: you take the cell in each row. For the example column the answer is ${answerFor(edgeExamples.oneColumn)}, which is simply the sum of the column.`,
  'edge-single-cell': () => `A one-by-one grid has a single choice, so the answer is that cell’s points. For the example the answer is ${answerFor(edgeExamples.singleCell)}.`,
  'edge-zero-rewards': () => `When every cell is zero, every path collects nothing and every move is free. For the example grid the answer is ${answerFor(edgeExamples.zeros)}.`,
  'edge-penalty-cost': () => `Moving costs one point per column step, so a big reward far away can lose to a smaller nearby one. In the example, reaching column 3 from column 0 costs 3, and the best answer is ${answerFor(edgeExamples.penalty)}.`,
  'edge-stay-in-column': () => `Staying in the same column between rows costs no distance, so a straight path pays only its points. In the example column the answer is ${answerFor(edgeExamples.oneColumn)} with no move cost at all.`,
  'edge-large-totals': () => `Points go up to 100000 and there can be 5 rows, so totals can reach about 500000. For the example the answer is ${answerFor(edgeExamples.large)}, and the sums fit easily in a normal number.`,
  'edge-invalid-input': () => 'A ragged matrix, where rows have different lengths, is rejected before any step runs. The parser checks that every row has the same number of columns.',
}

const IMPLEMENTATION = new Set(['left', 'right', 'combine', 'done'])

function frameNarration(step) {
  if (step.phase === 'combine' && step.row === 0) return `Row 0 has no earlier row, so each cell starts with its own points. ${step.message}`
  return `Row ${step.row}, ${step.phase === 'done' ? 'final result' : `${step.phase} sweep`}. ${WHY[step.phase]} ${step.message}`
}

// One beat per frame for the implementation scenes; one text beat for every other scene.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    const steps = run ? run.frames.filter(frame => frame.phase === scene.id) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: frameNarration(step), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id]() }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
