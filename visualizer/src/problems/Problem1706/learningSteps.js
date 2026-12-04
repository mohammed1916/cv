// Pure narration for the guided story. No JSX here: the scene component imports these beats.
import { buildTrace, parseInput } from './algorithm.js'

// Fixed inputs for the edge scenes. Each one is also listed in algorithm.js examples.
export const EDGE_EXAMPLES = {
  'edge-single-column': '[[-1],[1],[-1]]',
  'edge-v-trap': '[[1,-1],[-1,1]]',
  'edge-wall-stop': '[[1,1,1]]',
  'edge-parallel-slopes': '[[1,1,-1],[-1,1,1],[1,-1,-1]]',
}

export function edgeRun(sceneId) {
  const text = EDGE_EXAMPLES[sceneId]
  return text ? buildTrace(parseInput(text)) : null
}

// Implementation scenes map to the trace phases in algorithm.js (frame.phase).
const IMPLEMENTATION = {
  'impl-drop': { phase: 'drop', sentence: 'The ball starts on the top row at the column it was dropped into.' },
  'impl-move': { phase: 'move', sentence: 'The cell value gives the next column, and the ball moves there one row down.' },
  'impl-trap': { phase: 'trap', sentence: 'The next column is off the board or its cell has the other sign, so the ball stops and the column records -1.' },
  'impl-done': { phase: 'done', sentence: 'Every column now has its answer, and the list is the result.' },
}

const fmt = list => `[${list.join(', ')}]`

function narrationFor(scene, run) {
  const { m, n } = { m: run.input.length, n: run.input[0].length }
  switch (scene.id) {
    case 'problem-input-output':
      return `The input is a grid of ${m} rows and ${n} columns. Each cell holds 1 (send the ball right) or -1 (send it left). The output lists, for each column, where a ball dropped there leaves the bottom.`
    case 'problem-expected-result':
      return `The answer has one entry per column, so this grid gives ${n} entries. An entry is the exit column, or -1 when the ball is stuck. For this input the answer is ${fmt(run.result)}.`
    case 'req-grid-shape':
      return `Every row must have the same number of columns, so the grid is a true rectangle. The visual caps it at 6 rows and 6 columns. The current grid is ${m} by ${n}.`
    case 'req-cell-values':
      return 'Each cell is either 1 or -1, and nothing else is allowed. A 1 tilts the board so the ball moves one column to the right. A -1 moves it one column to the left.'
    case 'req-one-ball-per-column':
      return `One ball is dropped into each column at the top, so there are ${n} balls and ${n} answers. The balls do not interact, so each answer depends only on its own path. The output keeps the column order.`
    case 'req-move-by-cell':
      return 'The ball always reads the cell it is on, moves one row down, and shifts to the column that cell names. It keeps going until it leaves through the bottom or gets stuck. Only the current cell decides the next column.'
    case 'edge-single-column':
      return 'With a single column there is no room to slide sideways. The ball meets a -1 at the left wall on its first row, so it cannot move at all. The result is the single entry shown on the grid.'
    case 'edge-v-trap':
      return 'Here the top-left cell is 1 and points right at a -1, which points back left. That pair is a V: the ball cannot step into the other cell, so it is trapped at once. Both columns report -1.'
    case 'edge-wall-stop':
      return 'A row of 1s pushes each ball right by one column. The ball in the last column meets the right wall, so there is no cell to move into and it is stuck. Its entry is -1.'
    case 'edge-parallel-slopes':
      return 'Here the rows slope in several directions, so some balls follow a run of matching cells. A ball keeps moving while the next cell matches it, and stops at the first cell whose neighbour points the other way or off the board. The result is shown on the grid.'
    case 'intuition-follow-the-cell':
      return 'Think of the ball as a marker that always reads the cell it sits on. Its path has no choice to make, because the cell value says left or right. A single column is therefore fully determined by the grid.'
    case 'intuition-next-cell-decides':
      return 'Before moving, the ball checks the cell it would move into. If that cell is off the board, or its value differs from the current cell, the two form a V or a wall and the ball stops. Otherwise the step is safe.'
    case 'intuition-local-trap':
      return 'A trap needs only two neighbouring cells in one row, so it can be seen locally. The ball never needs to look at the rest of the grid. That is why following one ball at a time is enough.'
    case 'alt-row-by-row':
      return 'Another view moves all the balls together, one row at a time, and keeps a position for each column. Every row updates all live balls at once. The result is the same, but the bookkeeping is spread across all columns.'
    case 'alt-memo-per-cell':
      return 'A memoised search asks, for each cell, where a ball leaves from it, and reuses the answers. That adds machinery the problem does not need for a grid of at most 6 by 6. Each ball can be checked directly.'
    case 'alt-trace-each-ball':
      return 'Trace each ball on its own: drop it, read the cells row by row, and stop at the first trap. The walk checks one cell per row, so each column costs at most one check per row. It maps one to one onto the rules.'
    case 'select-trace-each-ball':
      return 'The chosen approach traces each ball separately. Its walk reads one cell per row and stops at the first trap, which is easy to check against the rules. The trace below follows exactly this walk.'
    default:
      return scene.title
  }
}

// Each beat has a title, a 2 to 4 sentence narration and, when relevant, the frame or the edge run it describes.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const impl = IMPLEMENTATION[scene.id]
  if (impl) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === impl.phase)
    if (!frames.length) {
      return [{ title: scene.title, narration: `This grid never reaches this step. ${impl.sentence}`, step: null }]
    }
    return frames.map(step => ({ title: scene.title, narration: `${step.message} ${impl.sentence}`, step }))
  }
  if (EDGE_EXAMPLES[scene.id]) {
    const edge = edgeRun(scene.id)
    return [{ title: scene.title, narration: narrationFor(scene, edge), run: edge }]
  }
  if (!run) return []
  return [{ title: scene.title, narration: narrationFor(scene, run) }]
}
