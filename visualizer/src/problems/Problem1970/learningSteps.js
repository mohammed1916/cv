// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching grids. None is copied from a problem statement. Six at most.
export const edgeExamples = {
  topRow: { row: 3, col: 2, cells: [[1, 1], [1, 2], [3, 2]] },
  bottomRow: { row: 2, col: 2, cells: [[2, 1], [2, 2]] },
  singleColumn: { row: 3, col: 3, cells: [[1, 1], [2, 1], [3, 1], [1, 3], [2, 3], [3, 3]] },
  smallest: { row: 2, col: 2, cells: [[1, 1], [2, 2]] },
  middleRow: { row: 3, col: 3, cells: [[2, 2], [2, 1], [2, 3]] },
  wall: { row: 3, col: 3, cells: [[1, 2], [2, 2], [3, 2]] },
}

// One requirement scene per edge case. `answer` is the day the grid stops crossing (null when the case is an input rule).
export const EDGE_CASES = [
  { id: 'edge-top-row', title: 'Edge case: an entire top row floods', example: 'topRow', answer: 1,
    text: 'Once every top-row cell is water, no path can start at the top, so the crossing ends on that day. Here the top row has two cells, and the day it floods is day 2.' },
  { id: 'edge-bottom-row', title: 'Edge case: an entire bottom row floods', example: 'bottomRow', answer: 1,
    text: 'A flooded bottom row removes every target cell. The crossing must end before the bottom row is complete, so the answer stops one day earlier.' },
  { id: 'edge-single-column', title: 'Edge case: a single column stays open late', example: 'singleColumn', answer: 6,
    text: 'Two columns flood completely, but the middle column stays land the whole time. That column alone still links the top and bottom, so every day has a crossing.' },
  { id: 'edge-smallest', title: 'Edge case: smallest two-by-two board', example: 'smallest', answer: 1,
    text: 'A two-by-two board has only four cells. Flooding the top-left and bottom-right cells leaves two open diagonal corners, so day 2 blocks every path.' },
  { id: 'edge-middle-row', title: 'Edge case: a middle row floods', example: 'middleRow', answer: 2,
    text: 'A full middle row separates the top from the bottom. Day 2 still leaves a side route, but day 3 closes the middle row and ends the crossing.' },
  { id: 'edge-wall', title: 'Edge case: a wall splits the board', example: 'wall', answer: 3,
    text: 'A vertical wall in the middle column covers the board from top to bottom. Both side columns stay open, so the crossing survives the whole wall.' },
  { id: 'edge-cell-count', title: 'Edge case: the answer equals the cell count', example: 'singleColumn', answer: 6,
    text: 'When land still crosses after the last cell floods, the answer is the number of cells. This grid is that case, because its open column never closes.' },
  { id: 'edge-duplicate', title: 'Edge case: duplicate cells are rejected', example: null, answer: null,
    text: 'Each cell can flood only once in the input. The parser rejects a repeated cell before any day is tested, so no answer is produced.' },
]

const NARRATION = {
  'input-output': 'The input is a JSON object with row, col and a list of 1-based flooded cells. The output is the last day on which land still links the top row to the bottom row. Day k floods the first k cells in the list.',
  'expected-answer': 'For the current input, the answer is the largest day with a crossing. Because flooding only removes land, a crossing that fails on one day fails on every later day.',
  'monotone': 'Flooding only removes land, so once a day has no crossing, every later day also has none. That makes the question "does a crossing exist on day k" split the days into a prefix of yes and a suffix of no. The boundary between them is the answer.',
  'probe-middle': 'Binary search tests the middle of the remaining range of days. A yes answer moves the lower bound up to that day, and a no answer moves the upper bound below it. Each probe halves the range.',
  'bfs-check': 'To test one day, the visualizer floods the first k cells and searches the remaining land breadth-first from every open top-row cell. If the search reaches the bottom row, that day has a crossing.',
  'linear-scan': 'One alternative tests day n, then n minus 1, and so on until a crossing appears. It is simple and correct, but it runs one search per day, so the work grows with the number of cells times the board size.',
  'reverse-union-find': 'Another alternative reverses the flooding: it starts from the full flood and reopens cells from last to first, joining land neighbours with a union-find structure. The first reopening that links the top and bottom gives the answer in near-linear time.',
  'gallop-search': 'A galloping search tests days 1, 2, 4, 8 and so on until a day fails, then binary searches the last gap. It needs fewer probes when the answer is small, but it is still one search per probe.',
  'chosen-strategy': 'The visualizer keeps binary search on the day, with a breadth-first search to test each day. It is easy to check against the rules, and each day is a single search over the grid.',
}

const PROBE = {
  yes: 'Land still links the top row to the bottom row on this day, so the last crossing day is at least this day.',
  no: 'Flooding this day blocks every route from top to bottom, so the last crossing day is before this day.',
}

// One beat per frame for the implementation scenes; text beats for everything else.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'probe' || scene.id === 'done') {
    if (!run) return []
    return run.frames.filter(frame => frame.phase === scene.id).map(step => ({
      title: scene.title,
      narration: scene.id === 'probe'
        ? `The search tests day ${step.mid} inside the range ${step.lo} to ${step.hi}. ${step.verdict ? PROBE.yes : PROBE.no}`
        : `The range has closed, so day ${step.result} is the last day with a crossing.`,
      step,
    }))
  }
  const edge = EDGE_CASES.find(item => item.id === scene.id)
  if (edge) return [{ title: scene.title, narration: edge.answer === null ? edge.text : `${edge.text} The answer is ${edge.answer}.` }]
  return [{ title: scene.title, narration: NARRATION[scene.id] ?? scene.title }]
}
