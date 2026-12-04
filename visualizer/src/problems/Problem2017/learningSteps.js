// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching grids only. None of these is copied from a problem statement.
export const edgeExamples = {
  minWidth: [[7, 9], [2, 4]],
  zeros: [[0, 0, 0], [0, 0, 0]],
  equalRows: [[3, 3, 3], [3, 3, 3]],
  topHeavy: [[9, 9, 9], [1, 1, 1]],
  bottomHeavy: [[1, 1, 1], [9, 9, 9]],
  maxWidth: [
    [5, 100, 3, 88, 7, 61, 2, 40, 9, 75, 4, 30],
    [60, 8, 90, 12, 44, 1, 70, 25, 3, 99, 15, 50],
  ],
}

// Which trace phases each implementation scene draws from.
export const IMPLEMENTATION_PHASES = {
  'build-totals': ['start'],
  'check-switch': ['switch'],
  'keep-best': ['best'],
  'return-best': ['done'],
}

const PHASE_WHY = {
  start: 'Before any switch, the second robot can collect the whole top row.',
  switch: 'Switching at this column leaves the top cells to its right and the bottom cells to its left.',
  best: 'The second robot takes the larger of the two remainders, and the best candidate so far is kept.',
  done: 'Every switch column has been compared, so the smallest candidate is the answer.',
}

const TEXT = {
  'input-output': 'The input is a grid of two rows, given as a JSON array of two arrays with the same length. The grid has between 2 and 12 columns, and each cell holds a whole number of points from 0 to 100. The output is one number: the fewest points the second robot can collect.',
  'expected-answer': 'For the current grid, the answer is the smallest second-robot total over every switch column. The first robot’s switch column fixes what the second robot can reach, so the answer is one number. The final beat of the trace shows it.',
  'grid-rule': 'Robot one starts at the top left and moves right, and it can drop to the bottom row once at one column. The cells it passes are taken, so the cells it leaves behind decide what the second robot can get. The first robot picks its switch column to make the second robot’s better option as small as possible.',
  'prefix-remainder': 'Start with the whole top row and subtract each cell as the first robot passes it. What remains after column i is the top suffix the second robot could collect. This is a running value, so it never needs a fresh sum.',
  'bottom-prefix': 'The bottom cells the first robot skipped are the ones to the left of its switch column. Keep a running total of them as the switch point moves right. This total only grows, so one addition per column is enough.',
  'best-of-two': 'For one switch column, the second robot can take either remainder, so its best is the larger of the two totals. The first robot wants the smallest of these larger values over all columns. That is a minimum of maximums, with one candidate per column.',
  'try-every-column': 'The direct method tries every switch column and adds up both remainders from scratch each time. It is easy to check against the rules and it is correct. Each check adds up to n cells, so the work grows with the square of the number of columns.',
  'recompute-sums': 'Recomputing sums is the same idea with the sums written out in full. Each column re-adds the cells it needs instead of reusing the previous total. This is useful as a reference check, but it repeats work the running totals avoid.',
  'min-over-candidates': 'Another method stores every column’s candidate in an array and takes the minimum at the end. It gives the same answer, but it uses extra memory for values that only the smallest one needs. A running minimum keeps only that one value.',
  'chosen-strategy': 'Use one left-to-right pass with running totals. Subtract the top cell as the switch moves right, add the bottom cell after each column, and keep the smallest candidate. Each column is handled once, so the work is linear in the number of columns. This is the method the trace animates.',
  'algorithm-trace': 'The walkthrough replays the code line by line for the current grid. Each step shows the totals, the candidate, and the best value so far.',
}

const EDGE = {
  'edge-min-width': 'The smallest allowed grid has two columns, so there are only two switch positions to compare. In the example with top 7 9 and bottom 2 4, switching at column 0 leaves 9 for the second robot, while switching at column 1 leaves 2. The answer is 2.',
  'edge-max-width': 'The widest allowed grid has twelve columns, so the trace checks twelve switch positions. The running totals must stay correct across the whole row. The trace keeps the smallest candidate it finds.',
  'edge-max-values': 'Cells can hold up to 100 points, so the totals can be large even though the method is unchanged. The example mixes 100-point cells with small ones to show that the comparison still picks the smallest candidate.',
  'edge-zero-points': 'When every cell is zero, every switch column gives a second-robot total of zero. The trace still checks each column, and the best value simply stays at zero. The answer is zero.',
  'edge-equal-rows': 'When both rows are identical, the middle switch gives the best balance. In the example with rows of 3 3 3, switching at column 1 gives 3, while switching at either end gives 6. The answer is 3.',
  'edge-switch-last': 'A large top row favours switching late, because the first robot keeps the expensive top cells to itself until the end. In the example with top 9 9 9 and bottom 1 1 1, the best switch is at the last column. The answer is 2.',
  'edge-switch-first': 'A large bottom row favours switching early, so the second robot cannot collect the bottom cells the first robot skipped. In the example with top 1 1 1 and bottom 9 9 9, the best switch is at column 0. The answer is 2.',
  'edge-large-top': 'A large top suffix means the second robot would collect a lot if the first robot switched early. Delaying the switch shrinks that suffix, so the minimum moves later. This is the same grid as the switch-last case, read from the top-suffix side.',
}

// Map each edge-case scene to its authored grid.
export const EDGE_EXAMPLE = {
  'edge-min-width': 'minWidth',
  'edge-max-width': 'maxWidth',
  'edge-max-values': 'maxWidth',
  'edge-zero-points': 'zeros',
  'edge-equal-rows': 'equalRows',
  'edge-switch-last': 'topHeavy',
  'edge-switch-first': 'bottomHeavy',
  'edge-large-top': 'topHeavy',
}

// One beat per frame for the implementation scenes; a narrated text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = IMPLEMENTATION_PHASES[scene.id]
  if (phases) {
    const steps = run ? run.frames.filter(frame => phases.includes(frame.phase)) : []
    if (steps.length) {
      return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[step.phase]} ${step.message}`, step }))
    }
    return [{ title: scene.title, narration: 'This step has no trace frames for the current grid, so there is nothing to replay here.' }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
