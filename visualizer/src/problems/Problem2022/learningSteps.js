// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None of them is copied from a problem statement.
export const edgeExamples = {
  oneCell: { original: [7], m: 1, n: 1 },
  singleRow: { original: [3, 1, 4], m: 1, n: 3 },
  singleColumn: { original: [2, 8, 5, 6], m: 4, n: 1 },
  mismatch: { original: [1, 2, 3, 4, 5], m: 2, n: 2 },
  tall: { original: [9, 8, 7, 6, 5, 4], m: 3, n: 2 },
  wide: { original: [100000, 2, 9, 40, 1, 3], m: 2, n: 3 },
}

// Which authored example each edge-case scene demonstrates.
export const edgeScenes = {
  'edge-one-cell': 'oneCell',
  'edge-single-row': 'singleRow',
  'edge-single-column': 'singleColumn',
  'edge-count-mismatch': 'mismatch',
  'edge-tall-grid': 'tall',
  'edge-wide-grid': 'wide',
  'edge-large-values': 'wide',
  'edge-order-kept': 'singleRow',
}

// Each implementation scene draws its beats from the trace frames of one phase.
const IMPLEMENTATION = {
  'check-size': 'start',
  'cut-row': 'row',
  'return-result': 'done',
}

const PHASE_REASON = {
  start: 'The reshape needs exactly m times n values, so the size is checked first.',
  row: 'Each row takes the next n consecutive values, so the flat order is kept.',
  done: 'The answer is the rows built so far, or an empty list when the size does not fit.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with an array original and two sizes, m and n. The output is an array of m rows, each with n values, or an empty array when no grid fits.',
  'expected-answer': 'For the current input, the answer is the grid built from the flat array. The rows keep the original order of the values.',
  'reshape-rule': 'The flat array must fill the grid exactly, so its length must equal m times n. When it does, the first n values form row 0, the next n form row 1, and so on. The order of the values never changes.',
  'index-mapping': 'Position i in the flat array lands at row floor(i / n) and column i mod n. For a 3 by 2 grid, position 3 is row 1 and column 1.',
  'read-in-order': 'Reading the flat array from left to right gives the grid row by row. No value has to move past another value.',
  'cut-every-n': 'Cutting the array every n values gives each row directly. There are m cuts, so the total length must equal m times n.',
  'nested-loop-copy': 'A nested loop copies each value into the current row, then starts a new row after every n copies. This works, but it writes more bookkeeping than needed.',
  'slice-per-row': 'Slicing takes n consecutive values at once. A loop from 0 to m-1 slices one row per turn, so no inner loop is needed.',
  'index-formula': 'Each target cell is computed from the index with division and remainder. This also works in one pass, but it is harder to read than slicing.',
  'chosen-strategy': 'Check the size first, then slice one row per loop turn. Each value is read once, so the work grows with m times n.',
}

const EDGE = {
  'edge-one-cell': 'One value and a 1 by 1 grid is the smallest case. The single value becomes the only cell.',
  'edge-single-row': 'With m equal to 1, the whole array is one row, so the flat order is the row order.',
  'edge-single-column': 'With n equal to 1, every value gets its own row. Each row holds exactly one value.',
  'edge-count-mismatch': 'Five values cannot fill a 2 by 2 grid of four cells. The size check fails first, so no row is built.',
  'edge-tall-grid': 'When there are more rows than columns, each row is cut after n values. The cuts move steadily down the array.',
  'edge-wide-grid': 'When there are more columns than rows, each row is longer. The first value stays at the front of row 0.',
  'edge-large-values': 'Values up to 100000 are plain numbers, so they are copied without change. The size check uses m times n, not the values.',
  'edge-order-kept': 'Read left to right, the grid is the array in order. Position i is row floor(i / n) and column i mod n.',
}

const resultOf = key => buildTrace(edgeExamples[key]).result

// One beat per frame for the implementation scenes; a text beat when the phase never runs.
function implementationBeats(scene, run) {
  const phase = IMPLEMENTATION[scene.id]
  const steps = run ? run.frames.filter(frame => frame.kind === phase || frame.phase === phase) : []
  if (steps.length) {
    return steps.map(step => ({ title: scene.title, narration: `${PHASE_REASON[phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: 'The size does not match, so no row is cut and this step does not run.' }]
}

// Returns the beats for one scene. Requirement, intuition and alternative scenes are text beats; implementation
// scenes are built from the run's trace frames.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) return implementationBeats(scene, run)
  if (edgeScenes[scene.id]) {
    const key = edgeScenes[scene.id]
    const result = resultOf(key)
    const answer = result.length ? `The answer is ${JSON.stringify(result)}.` : 'The answer is an empty list.'
    return [{ title: scene.title, narration: `${EDGE[scene.id]} ${answer}` }]
  }
  if (scene.id === 'expected-answer' && run) {
    return [{ title: scene.title, narration: `${TEXT[scene.id]} For this input the answer is ${JSON.stringify(run.result)}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
