// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Six authored teaching inputs. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  mismatch: { grid: [[1, 2], [4, 6]], x: 2 },
  allAgree: { grid: [[7, 7], [7, 7]], x: 3 },
  oneCell: { grid: [[9]], x: 4 },
  singleRow: { grid: [[2, 10, 6]], x: 4 },
  unitStep: { grid: [[5, 1], [3, 8]], x: 1 },
  largeStep: { grid: [[3, 13]], x: 10 },
}

export function transpose(grid) {
  return grid[0].map((_, c) => grid.map(row => row[c]))
}

// Each edge-case scene shows one of the examples above. Two scenes reuse an example on purpose.
export const edgeScenes = {
  'edge-mismatch': edgeExamples.mismatch,
  'edge-all-agree': edgeExamples.allAgree,
  'edge-one-cell': edgeExamples.oneCell,
  'edge-single-row': edgeExamples.singleRow,
  'edge-single-column': { grid: transpose(edgeExamples.singleRow.grid), x: edgeExamples.singleRow.x },
  'edge-unit-step': edgeExamples.unitStep,
  'edge-even-count': edgeExamples.unitStep,
  'edge-step-above-values': edgeExamples.largeStep,
}

// Implementation scenes map to the trace phases in algorithm.js.
export const IMPLEMENTATION_PHASES = {
  'residue-check': 'start',
  quotients: 'quotients',
  median: 'median',
  result: 'done',
}

const FALLBACK = {
  start: 'This grid has no first value to check, so no shared remainder is recorded.',
  quotients: 'The grid fails the remainder check, so no quotients are built. The answer is -1 without a sort.',
  median: 'No median is chosen because the grid cannot be made uniform. There is no target to measure from.',
  done: 'The result is available once the grid has been checked.',
}

const NARRATION = {
  'input-output': 'The input is a JSON object with a grid of 1 to 6 rows and columns, plus a step x. Every cell is a whole number from 1 to 1000, and x is from 1 to 100. The output is the fewest additions or subtractions of x that make every cell equal, or -1 when that cannot happen.',
  'expected-answer': 'For the current grid, the answer is the total number of single steps of x needed to bring every cell to one shared value. When the grid cannot be made uniform, the answer is -1. The number depends on the cells and on x together.',

  'reach-rule': 'Each operation adds or subtracts x, so a cell only ever changes by a multiple of x. Two cells can therefore meet only when they share the same remainder mod x. Once that holds, the target is any value with that remainder, and the cost is counted in steps of x.',
  'edge-mismatch': 'The value 1 leaves remainder 1 mod 2, while the value 2 leaves remainder 0. No sequence of additions or subtractions of 2 can join two values with different remainders. The answer is -1 as soon as one cell breaks the shared remainder.',
  'edge-all-agree': 'Every cell already holds 7 in this example, so the grid is uniform before any operation. Each distance to the target is zero. The answer is 0.',
  'edge-one-cell': 'A grid with one cell has nothing to match against. Its only value is already uniform, so no operation is needed. The answer is 0.',
  'edge-single-row': 'A single row is still a grid, so the same rule applies to its three cells. Their quotients after dividing by 4 are 0, 2 and 1, so the sorted median is 1. The total distance is 2.',
  'edge-single-column': 'A single column is the same data read top to bottom. Transposing a grid does not change which cells share a remainder, or the total distance to the median. The answer is 2 here, the same as for the single row.',
  'edge-unit-step': 'When x is 1, every value is reachable from every other value. The quotients are the values themselves, here 1, 3, 5 and 8, and the median is 5. The total distance is 9.',
  'edge-even-count': 'With an even number of cells, either middle quotient gives the minimum. For 1, 3, 5 and 8, the target 3 costs 9 and the target 5 also costs 9. Either middle index is a correct median.',
  'edge-step-above-values': 'A value smaller than x has quotient zero, and a value from x to 2x - 1 has quotient one. Here x is 10, so 3 becomes 0 and 13 becomes 1. The answer is 1, a single step of 10 from the lower cell to the higher one.',

  'remainder-invariant': 'Every operation changes a cell by exactly x, so its remainder mod x never changes. Cells with different remainders can therefore never become equal. This invariant decides whether an answer exists at all.',
  'quotient-view': 'Once every cell shares remainder r, write each cell as r plus x times q. Moving one cell to another then means moving between their quotients by whole steps. The problem becomes one about the quotients alone.',
  'median-target': 'The total of the distances from each quotient to a target is smallest when the target is a median. Moving the target one step away from the median can only add distance. So the median gives the minimum.',

  'try-every-target': 'A direct method tries every cell value as the target and sums the distances. It is correct, but it repeats many sums. With many cells, the work grows with the square of the number of cells.',
  'ternary-target': 'The total distance is a convex function of the target, so a ternary search over the quotient range also finds the minimum. It needs fewer probes than trying every target. Each probe still computes a full distance sum.',
  'sort-and-median': 'Sorting the quotients places the median at the middle index, so one pass gives the answer. Sorting costs O(mn log(mn)), and reading the median costs O(1). This is the approach the visualizer uses.',

  'chosen-strategy': 'Check the shared remainder first, then sort the quotients and take the median. The sum of distances to that median is the answer. This needs one check, one sort and one pass.',
}

// Implementation scenes draw their beats from the trace frames for their phase.
// If no frame matches, the scene shows a text beat instead.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[phase] }]
  }
  return [{ title: scene.title, narration: NARRATION[scene.id] ?? scene.title }]
}
