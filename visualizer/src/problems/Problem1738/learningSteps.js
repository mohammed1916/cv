// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are invented here, not taken from any problem statement.
export const edgeExamples = {
  single: { matrix: [[9]], k: 1 },
  row: { matrix: [[6, 1, 2]], k: 3 },
  column: { matrix: [[7], [1]], k: 2 },
  zeros: { matrix: [[4, 4], [4, 4]], k: 3 },
  smallest: { matrix: [[0, 5], [3, 0]], k: 4 },
  ties: { matrix: [[1, 0, 3], [2, 2, 0]], k: 4 },
}

// Each requirement scene reads one of the inputs above (some reuse a matrix with a different k).
const EDGE_INPUTS = {
  'edge-single-coordinate': edgeExamples.single,
  'edge-single-row': edgeExamples.row,
  'edge-single-column': edgeExamples.column,
  'edge-repeated-zeros': edgeExamples.zeros,
  'edge-smallest-coordinate': edgeExamples.smallest,
  'edge-k-one': { matrix: edgeExamples.smallest.matrix, k: 1 },
  'edge-ties': edgeExamples.ties,
  'edge-last-rank': { matrix: edgeExamples.ties.matrix, k: edgeExamples.ties.matrix.length * edgeExamples.ties.matrix[0].length },
}

const EDGE_TEXT = {
  'edge-single-coordinate': 'A one by one matrix has one coordinate, so k can only be 1.',
  'edge-single-row': 'A single row builds its coordinates from left to right, each one XORed with the cell before it.',
  'edge-single-column': 'A single column builds from top to bottom, so each cell XORs with the cell above it.',
  'edge-repeated-zeros': 'Equal values can give equal results, and each one still takes its own place in the ranking.',
  'edge-smallest-coordinate': 'The smallest coordinate here is 0 at (0, 0), and it sits at the bottom of the sorted list.',
  'edge-k-one': 'With k equal to one, the answer is the largest coordinate value of the same grid.',
  'edge-ties': 'Tied values all count, so the value 1 that appears three times fills three ranks.',
  'edge-last-rank': 'Setting k to the number of cells picks the smallest value of the grid.',
}

const EDGE_ORDER = Object.keys(EDGE_INPUTS)

// Text beats for the problem, intuition, alternatives and selection scenes. Each returns 2 to 4 sentences.
const TEXT = {
  'input-output': run => [
    'The input is a JSON object with a matrix of 1 to 6 rows and columns, and an integer k.',
    'Matrix values are integers from 0 to 15, and k counts from 1 to the number of cells.',
    'The output is the kth largest value among all coordinate XORs.',
  ],
  'expected-answer': run => [
    'Each cell of the matrix produces one coordinate value.',
    'The answer is the value at position k in those values, sorted from largest to smallest.',
    run ? `For the current input the answer is ${run.result}.` : 'The answer depends on the matrix and on k.',
  ],
  'corner-rectangle': () => [
    'Cell (i, j) stands for the rectangle that starts at (0, 0) and ends at that cell.',
    'Its value is the XOR of every matrix value inside that rectangle.',
    'When the smaller rectangles above and to the left are known, only the cell itself is new.',
  ],
  'overlap-cancels': () => [
    'The rectangle above and the rectangle to the left both contain the shared corner square.',
    'XORing that corner out once more cancels the overlap, so it is not counted twice.',
    'XORing in the cell value finishes the rectangle, so each prefix is built from three neighbours.',
  ],
  'rank-after-collect': () => [
    'Every cell value goes into one list, and equal values keep their own entries.',
    'Once the list is sorted from largest, the kth entry is the kth largest value.',
    'Choosing index k minus one turns the 1-indexed rank into an array position.',
  ],
  'rectangle-scan': () => [
    'One option recomputes each coordinate by XORing its whole rectangle from scratch.',
    'That repeats work for every cell, so the total work grows with the square of the grid size.',
    'It is correct for small grids, but the prefix table avoids repeating the same XORs.',
  ],
  'top-k-heap': () => [
    'A min-heap can hold only the k largest values seen so far while the cells are scanned.',
    'Each new value is compared with the heap top and replaces it only when it is larger.',
    'This costs O(mn log k), which helps when k is small, but it is harder to follow cell by cell.',
  ],
  'quickselect': () => [
    'Quickselect partitions the list around a pivot until the kth largest value is in place.',
    'After the prefix table is built, it runs in expected linear time, so it can beat a full sort.',
    'The visual keeps the full sort, because each sorted position is easy to see.',
  ],
  'chosen-approach': () => [
    'The chosen approach builds the prefix table once, then collects and sorts the values.',
    'With at most 36 cells in this visual, a full sort is simple enough to show every step.',
    'The total cost is O(mn log(mn)) time and O(mn) space.',
  ],
}

const IMPLEMENTATION = new Set(['prefix', 'sort', 'done'])

function edgeBeat(scene) {
  const input = EDGE_INPUTS[scene.id]
  const { matrix, k } = input
  const { result } = buildTrace(input)
  return [{
    title: scene.title,
    input,
    result,
    narration: [EDGE_TEXT[scene.id], `Example: matrix ${JSON.stringify(matrix)}, k = ${k}.`, `The answer is ${result}.`].join(' '),
  }]
}

function frameBeats(scene, run) {
  if (!run) return []
  return run.frames.filter(frame => frame.phase === scene.id).map(step => {
    let sentences
    if (step.phase === 'prefix') {
      const [i, j] = step.cell
      sentences = [`Visit cell (${i}, ${j}) in row-major order.`, step.message,
        'It combines the prefix above and the prefix to the left, XORs out the shared corner, and then XORs in this matrix value.']
    } else if (step.phase === 'sort') {
      sentences = ['Every cell value is now in the list.', step.message,
        'Sorting from largest puts the kth largest at index k minus one.']
    } else {
      sentences = [`Index ${step.kth} is position ${step.kth + 1} counted from the largest.`, step.message,
        'Every value before that index is at least as large, so it is the kth largest.']
    }
    return { title: scene.title, narration: sentences.join(' '), step }
  })
}

// One beat per requirement scene; frame beats for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace') return []
  if (EDGE_INPUTS[scene.id]) return edgeBeat(scene)
  if (IMPLEMENTATION.has(scene.id)) return frameBeats(scene, run)
  const write = TEXT[scene.id]
  if (!write) return []
  return [{ title: scene.title, narration: write(run).join(' ') }]
}

export { EDGE_ORDER, EDGE_INPUTS }
