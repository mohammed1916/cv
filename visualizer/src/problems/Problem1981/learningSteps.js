// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are our own examples, not taken from any problem statement.
export const edgeExamples = {
  allAbove: { mat: [[5, 6], [7]], target: 3 },
  allBelow: { mat: [[1, 2], [1, 1]], target: 50 },
  duplicates: { mat: [[3, 3, 3], [4, 4]], target: 10 },
  exact: { mat: [[1, 2], [3, 4]], target: 5 },
}

// The set of totals reachable after all rows, sorted. Mirrors the trace without changing the solver.
export function reachableTotals(mat) {
  const reachable = mat.reduce((sums, row) => new Set([...sums].flatMap(sum => row.map(value => sum + value))), new Set([0]))
  return [...reachable].sort((a, b) => a - b)
}

export function summarize({ mat, target }) {
  const sums = reachableTotals(mat)
  const choices = mat.reduce((count, row) => count * row.length, 1)
  return { sums, choices, result: buildTrace({ mat, target }).result }
}

// Implementation scenes are keyed by trace phase id, so each scene's beats are the frames of that phase.
const IMPLEMENTATION_SCENES = new Set(['start', 'row', 'closest', 'done'])

const PHASE_NARRATION = {
  start: 'Each later row extends these totals, so the starting set is the seed for the whole process. Only zero is reachable before any row is read.',
  row: 'Each row contributes exactly one value, so every total already in the set is extended by each value in that row. A set keeps one copy of each total, which merges duplicates.',
  closest: 'After the last row, the set holds every total that a full selection can reach. The answer is the smallest distance from one of those totals to the target.',
  done: 'The smallest distance is the answer, and the problem asks only for that number. Other totals no longer matter once this distance is known.',
}

const TEXT = {
  'input-output': 'The input is a matrix of rows and an integer target. The output is the smallest absolute difference between the target and a total that picks exactly one value from each row.',
  'expected-answer': 'The answer is a single number, the smallest distance found after every row has been processed. A distance of zero means a total hits the target exactly.',
  'one-choice-per-row': 'Every row must contribute exactly one value, and rows cannot be skipped. A total is only legal when it is built from one choice in each row.',
  'distance-rule': 'The distance of a total is its absolute difference from the target. Totals above and below the target are measured the same way.',
  'start-empty': 'Before any row is read, the only total is zero. Adding the first row then turns that zero into the values of the first row.',
  'reachable-only': 'Only totals that some full selection can produce matter. Totals that no selection reaches are never candidates for the answer.',
  'result-minimum': 'The answer is the minimum distance over all reachable totals. Once that minimum is known, the matrix is not needed again.',
  'row-by-row': 'Each row is processed in turn, and the totals after one row become the starting totals for the next. This builds every full selection without listing them.',
  'merge-totals': 'Different choices can reach the same total. Keeping one copy of each total means later rows work on distinct sums only.',
  'closest-last': 'The distance is only meaningful once every row has been added. Until then, a total can still change, so the closest total is found at the end.',
  'all-choices': 'Trying every combination checks each full selection directly. This is correct, but the number of combinations multiplies with every row, so it grows too fast for long rows.',
  'reachable-set': 'Keeping the set of reachable totals avoids repeating work for identical sums. Each row then costs about the number of totals times the row length.',
  'bitset': 'Each reachable total can be stored as one bit, and adding a value shifts the bits. This is a fast variant of the same idea, but the set version is easier to follow.',
  'chosen-strategy': 'Keep the set of reachable totals, extend it one row at a time, and report the closest total at the end. The set removes duplicate work at every row.',
}

function edgeText(id) {
  if (id === 'edge-all-above') {
    const { sums, result } = summarize(edgeExamples.allAbove)
    const { target } = edgeExamples.allAbove
    return `Every reachable total here is above the target of ${target}. The smallest total is ${sums[0]}, so the answer is ${sums[0]} minus ${target}, which is ${result}.`
  }
  if (id === 'edge-all-below') {
    const { sums, result } = summarize(edgeExamples.allBelow)
    const { target } = edgeExamples.allBelow
    return `Every reachable total here is below the target of ${target}. The largest total is ${sums[sums.length - 1]}, so the answer is ${target} minus ${sums[sums.length - 1]}, which is ${result}.`
  }
  if (id === 'edge-duplicate-values') {
    const { sums, choices, result } = summarize(edgeExamples.duplicates)
    return `The matrix has ${choices} possible selections, yet they reach only ${sums.length} total: ${sums[0]}. Keeping one copy of that total gives the answer ${result}, its distance from the target.`
  }
  return null
}

// One beat per frame for the implementation scenes; narrated text beats otherwise.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_SCENES.has(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(frame => ({ title: scene.title, narration: `${frame.message} ${PHASE_NARRATION[scene.id]}`, step: frame }))
  }
  const narration = edgeText(scene.id) ?? TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration }]
}
