// Pure narration for the guided story. No JSX here, so the node tests can load it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Edge example inputs. Each one exercises the edge case named by its scene id.
export const EDGE_EXAMPLES = {
  'edge-zero-demand': '{"rows":[3,0,2],"cols":[1,4]}',
  'edge-single-cell': '{"rows":[6],"cols":[6]}',
  'edge-all-zero': '{"rows":[0,0],"cols":[0,0,0]}',
  'edge-single-row': '{"rows":[9],"cols":[4,5]}',
  'edge-single-column': '{"rows":[2,3,4],"cols":[9]}',
  'edge-tie-zero-cell': '{"rows":[2,3],"cols":[2,3]}',
}

// Each implementation scene shows one trace phase.
export const TRACE_SCENES = {
  'trace-start': 'start',
  'trace-compare': 'compare',
  'trace-place': 'place',
  'trace-advance': 'advance',
  'trace-done': 'done',
}

const PHASE_NOTE = {
  start: 'Every cell starts at zero, and each row and column keeps its full demand.',
  compare: 'Compare the row demand that is still open with the column demand that is still open.',
  place: 'Write the smaller amount into the current cell and subtract it from both demands.',
  advance: 'Move on to the next row or column that the placement has finished.',
  done: 'Every demand is met, so the filled grid is returned.',
}

const show = grid => JSON.stringify(grid)

const EDGE_NARRATION = {
  'edge-zero-demand': r => [
    'Row 2 needs nothing, but the walk still visits it. It places 0 in that row and moves on, so an empty row needs no special case.',
    `For this example the grid is ${show(r.result)}.`,
  ],
  'edge-single-cell': r => [
    'With one row and one column, the only cell must take the whole total. The walk places that amount and both demands drop to zero together.',
    `The grid is ${show(r.result)}.`,
  ],
  'edge-all-zero': r => [
    'Every demand is zero, so every cell must be zero. The walk still runs, writes zeros, and finishes with the correct grid.',
    `The grid is ${show(r.result)}.`,
  ],
  'edge-single-row': r => [
    'With one row, the row total is split across the columns. The walk fills the first column with its full demand, then moves right until the row is used up.',
    `The grid is ${show(r.result)}.`,
  ],
  'edge-single-column': r => [
    'With one column, the column total is split across the rows. Each row takes its full demand in turn as the walk moves down.',
    `The grid is ${show(r.result)}.`,
  ],
  'edge-tie-zero-cell': r => [
    'Row 1 and column 1 both finish at the first cell. The walk moves down while column 1 is already empty, so cell (2, 1) gets 0.',
    `The zero is expected, and the grid is ${show(r.result)}.`,
  ],
}

const TEXT = {
  'input-output': run => [
    'You receive two lists: rows gives the total each row must add up to, and cols gives the total each column must add up to. The answer is a grid with one row per entry of rows and one column per entry of cols.',
    `For this input the grid has ${run.input.rows.length} rows and ${run.input.cols.length} columns, and both lists add up to ${run.input.rows.reduce((a, b) => a + b, 0)}.`,
  ],
  'expected-grid': run => [
    'The answer is a grid of non-negative integers where row i adds up to rows[i] and column j adds up to cols[j]. Many grids satisfy this, so any valid grid is a correct answer.',
    `The solver returns ${show(run.result)}. Each row sum and each column sum in it matches the input.`,
  ],
  'edge-totals-match': () => [
    'The row total and the column total must be equal, because both count the same sum of every cell. The parser rejects inputs where they differ.',
    'If the totals were different, no grid could satisfy every row and column at the same time.',
  ],
  'edge-not-unique': () => [
    'Several grids can match the same sums, so the solver is judged by validity rather than by one expected grid. The greedy walk returns one of them.',
    'A different valid grid is also a correct answer for the same input.',
  ],
  'intuition-min-satisfies': () => [
    'Place the smaller of the open row demand and the open column demand in the current cell. That amount finishes at least one of the two.',
    'It never overshoots either demand, so every placed value is safe.',
  ],
  'intuition-equal-totals': () => [
    'Each placement subtracts the same amount from one row and one column. Therefore the open row total always equals the open column total.',
    'Because the two totals stay equal, the walk always has a valid amount to place and never gets stuck.',
  ],
  'intuition-walk-length': () => [
    'Each step moves either down one row or right one column, never both. The walk therefore places at most rows plus columns minus one values.',
    'That bound is why the method is fast even before any grid cell is examined.',
  ],
  'alt-brute-force': () => [
    'A direct search could try every value for every cell and backtrack whenever a row or column overshoots. The number of candidate grids grows very fast.',
    'Even eight rows and eight columns with totals near 50 would make that search far too slow.',
  ],
  'alt-flow': () => [
    'The same sums can be read as a transportation problem: rows supply units and columns demand units. A max-flow method can find a feasible shipment.',
    'It is correct, but it needs graph machinery that the greedy walk does not need.',
  ],
  'alt-proportional': () => [
    'Spread each row total across the columns in proportion to the column totals, so cell (i, j) equals rows[i] times cols[j] divided by the total.',
    'The exact fractions sum correctly, but rounding them to integers can break a row or column sum.',
  ],
  'chosen-strategy': () => [
    'The greedy walk is the choice. It takes at most rows plus columns steps and always produces a valid grid when the totals match.',
    'It needs no search and no backtracking, so it is the simplest method that is still provably correct.',
  ],
}

function sentencesFor(scene, run) {
  if (EDGE_EXAMPLES[scene.id]) {
    const example = buildTrace(parseInput(EDGE_EXAMPLES[scene.id]));
    return EDGE_NARRATION[scene.id](example);
  }
  if (TEXT[scene.id]) return TEXT[scene.id](run);
  return null;
}

// Returns the beats for one scene. Trace scenes use the run's frames for their phase; the others are authored text.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_SCENES[scene.id];
  if (phase) {
    if (!run) return [];
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({
        title: scene.title,
        narration: `${PHASE_NOTE[phase]} ${step.message}`,
        step,
      }));
  }
  if ((scene.id === 'expected-grid' || scene.id === 'input-output') && !run) return [];
  const lines = sentencesFor(scene, run);
  if (!lines) return [];
  // One beat per authored scene, so each beat keeps its full 2 to 4 sentences together.
  return [{ title: scene.title, narration: lines.join(' ') }];
}
