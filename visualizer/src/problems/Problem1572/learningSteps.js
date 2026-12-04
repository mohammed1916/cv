// Pure JS: guided-story narration and authored example inputs. No JSX here.
import { buildTrace } from './algorithm.js'

const TWO = [[2, 0], [1, 3]]
const ONE = [[4]]
const ODD = [[-2, 7, 1], [3, -5, 0], [6, 4, -8]]
const OFF = [[1, 8, 2], [7, 3, 9], [4, 6, 5]]
const NEG = [[-1, -2], [-3, -4]]
const BIG = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => ((r * 5 + c * 7) % 19) - 9))

// Six authored inputs for the Examples menu. None is copied from a problem statement.
export const EXAMPLES = [
  { label: 'Two by two', input: JSON.stringify(TWO) },
  { label: 'Single cell', input: JSON.stringify(ONE) },
  { label: 'Odd centre', input: JSON.stringify(ODD) },
  { label: 'Off-diagonal values', input: JSON.stringify(OFF) },
  { label: 'Negative values', input: JSON.stringify(NEG) },
  { label: 'Largest: 8 by 8', input: JSON.stringify(BIG) },
]

// Edge scenes: each shows its own example grid, whatever input the reader picked.
export const EDGE_INPUTS = {
  'square-grid': TWO,
  'one-cell': ONE,
  'even-no-centre': TWO,
  'odd-centre-once': ODD,
  'off-diagonal-ignored': OFF,
  'negative-values': NEG,
  'two-cells-per-row': ODD,
  'largest-grid': BIG,
}

// The run a scene should show: an edge scene uses its own grid, other scenes use the current run.
export function runFor(sceneId, run) {
  if (EDGE_INPUTS[sceneId]) return buildTrace(EDGE_INPUTS[sceneId]);
  return run ?? null;
}

// Frame phases that the implementation scenes replay, with the reason each step exists.
const WHY = {
  start: 'The total starts at zero, so every addition below counts a real diagonal cell.',
  primary: 'The main diagonal has one cell per row, in the column that matches the row.',
  secondary: 'The anti-diagonal cell is the mirror image in column n - 1 - row, a different cell unless this row is the centre.',
  center: 'When the mirror column equals the row, both diagonals name the same cell, and that cell was already added.',
  done: 'Every row has been visited, so the total covers each diagonal cell exactly once.',
};
const NO_CENTRE = 'This grid has no centre cell because its size is even, so this step does not run.';

const NARRATION = {
  'grid-and-answer': view => `The input is a square grid of integers, and the answer is one number: the total of its diagonal cells. For this grid the answer is ${view.result}. Each value you enter stays between -9 and 9.`,
  'what-counts': () => 'A diagonal cell has its row equal to its column, or its row plus its column equal to n minus 1. Each diagonal cell is added to the total once. Cells that lie on neither diagonal are never added.',
  'square-grid': () => 'The grid has n rows and n columns, and every row has exactly n cells. That shape gives each row one main-diagonal cell (column = row) and one mirror cell (column = n - 1 - row). This 2 by 2 grid has no shared cell, so all four cells are diagonal cells.',
  'one-cell': view => `A 1 by 1 grid has one cell, and that cell sits on both diagonals at once. The answer must count it once, not twice. Here the only cell is the answer, ${view.result}.`,
  'even-no-centre': () => 'When n is even, no cell lies on both diagonals, because row = column and row + column = n - 1 cannot both hold. Every row therefore contributes two different cells. Nothing needs to be subtracted.',
  'odd-centre-once': () => 'When n is odd, the middle row and middle column meet at the centre cell, where row = column = (n - 1) / 2. That cell is on both diagonals, so it is counted once. Adding the two diagonals without this check would count it twice.',
  'off-diagonal-ignored': view => `Cells that lie on neither diagonal never enter the sum, however large they are. In this grid the values 8, 7, 9 and 6 are off both diagonals and are left out. The five diagonal cells give the answer ${view.result}.`,
  'negative-values': view => `Diagonal values can be negative, so the total can fall below zero. The rule does not change: add each diagonal cell once, whatever its sign. The four cells of this 2 by 2 grid add up to ${view.result}.`,
  'two-cells-per-row': () => 'Each row contributes its main-diagonal cell and its anti-diagonal cell, which sit in different columns except at the centre. Counting row by row therefore covers every diagonal cell exactly once. This 3 by 3 grid has five diagonal cells, two in each outer row and one at the centre.',
  'largest-grid': () => 'The largest allowed grid is 8 by 8, with values from -9 to 9. The same rule still holds: 16 diagonal cells are counted, each once. Checking every one of the 64 cells would work, but the row walk only visits the diagonal cells.',
  'two-diagonals': () => 'The main diagonal runs from the top left to the bottom right, where row equals column. The anti-diagonal runs from the top right to the bottom left, where row plus column equals n minus 1. Together these two lines are the only cells the answer needs.',
  'mirror-column': () => 'For row i, the anti-diagonal cell sits in column n - 1 - i. Walking down the rows, the main-diagonal column moves right while the mirror column moves left. Each row therefore gives one pair of cells, and the pairs cover both diagonals.',
  'row-pair': () => 'So one loop over the rows is enough: in each row, add the cell at column i and the cell at column n - 1 - i. When those two columns are the same, the row is the centre, so skip the second add. The loop runs n times and does at most two additions per row.',
  'full-scan': () => 'The simplest method checks all n times n cells and adds a cell when its row equals its column or its row plus column equals n minus 1. It is correct, but it inspects every cell, including the off-diagonal ones that never count. An 8 by 8 grid needs 64 checks.',
  'separate-sums': () => 'A second method sums the main diagonal in one loop, sums the anti-diagonal in another loop, and then subtracts the centre if n is odd. It is linear and easy to read. The correction step is the part that is easy to forget.',
  'one-pass-rows': () => 'The row method does one loop of n steps and touches each diagonal cell exactly once. It needs no second loop and no separate correction, because the skip check handles the shared centre in the same place. The stage below traces this exact method.',
  'chosen-approach': () => 'The one-pass row method is the choice: n steps, two additions per row, and a single check for the shared centre. The implementation stage below follows the same five steps, and the walkthrough runs them in order.',
};

export const STAGE_SCENES = {
  problem: ['grid-and-answer', 'what-counts'],
  requirements: ['square-grid', 'one-cell', 'even-no-centre', 'odd-centre-once', 'off-diagonal-ignored', 'negative-values', 'two-cells-per-row', 'largest-grid'],
  intuition: ['two-diagonals', 'mirror-column', 'row-pair'],
  alternatives: ['full-scan', 'separate-sums', 'one-pass-rows'],
  selection: ['chosen-approach'],
  implementation: ['start', 'primary', 'secondary', 'center', 'done'],
};

// One beat per trace frame of the scene's phase. Filters by frame.phase, so each scene replays only its own steps.
export function getLearningSteps({ scene, run }) {
  if (WHY[scene.id]) {
    if (!run) return [];
    const frames = run.frames.filter(frame => frame.phase === scene.id);
    if (!frames.length) return [{ title: scene.title, narration: NO_CENTRE }];
    return frames.map(step => ({ title: scene.title, narration: `${WHY[scene.id]} ${step.message}`, step }));
  }
  const view = runFor(scene.id, run);
  const write = NARRATION[scene.id];
  if (!write || !view) return [];
  return [{ title: scene.title, narration: write(view) }];
}
