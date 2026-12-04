// Scene-to-frame mapping for the guided story. Pure JS so the node test can import it directly.

// Authored teaching matrices. None is copied from a problem statement.
export const edgeExamples = {
  single: [[1]],
  rowsPassColumnsFail: [[1, 2], [1, 2]],
  duplicateInRow: [[1, 1], [2, 2]],
  latin: [[1, 2, 3], [2, 3, 1], [3, 1, 2]],
  lateFailure: [[1, 2, 3], [2, 3, 1], [3, 1, 3]],
}

// Line by line verdict: a line is complete when it holds n distinct values.
export function lineVerdicts(matrix) {
  const n = matrix.length
  const rows = matrix.map(row => new Set(row).size === n)
  const columns = matrix.map((_, c) => new Set(matrix.map(row => row[c])).size === n)
  return { rows, columns, valid: rows.every(Boolean) && columns.every(Boolean) }
}

// Which authored example each edge-case scene shows.
const EXAMPLE_FOR = {
  'edge-one-cell': 'single',
  'edge-rows-pass-columns-fail': 'rowsPassColumnsFail',
  'edge-duplicate-in-row': 'duplicateInRow',
  'edge-valid-latin': 'latin',
  'edge-late-failure': 'lateFailure',
}

export const exampleKeyFor = id => EXAMPLE_FOR[id] ?? null

const TEXT = {
  'input-output': 'The input is a square matrix of integers, given as JSON rows, with n from 1 to 9. The output is true when every row and every column contains each value from 1 to n, and false otherwise. Each value must be an integer in that range.',
  'expected-answer': 'The answer depends only on whether each line holds n distinct values. A single incomplete line settles the answer as false. When every line passes, the answer is true.',
  'matrix-rule': 'The matrix has n rows and n columns, and every value is from 1 to n. A line is complete when it holds every value from 1 to n, which is the same as holding n distinct values. The answer is true only when every row and every column is complete.',
  'edge-one-cell': 'A 1 by 1 matrix holds only the value 1. Its single row and its single column each hold one distinct value, which is n, so the answer is true. The same check runs for both the row and the column.',
  'edge-rows-pass-columns-fail': 'Each row is complete on its own, since each holds 1 and 2. The first column reads 1 and 1, which repeats a value and misses 2. The answer is false because columns are checked as well as rows.',
  'edge-duplicate-in-row': 'The first row reads 1 and 1, so it repeats 1 and misses 2. The row check catches this before any column is needed. The answer is false.',
  'edge-valid-latin': 'Every row and every column of this 3 by 3 matrix holds the values 1, 2 and 3 once each. Each line has three distinct values. The answer is true.',
  'edge-late-failure': 'The first two rows are complete, so those lines pass. The third row reads 3, 1, 3 and misses 2, so the failure only appears on the last row. The answer is false, and the earlier passes do not change it.',
  'edge-largest-size': 'The problem allows n up to 9, so a line can hold up to nine values. The same check applies at every size: count the distinct values in each line and compare with n. No special case exists for large matrices.',
  'edge-values-outside-range': 'Every value must be an integer from 1 to n. A value such as 0 or a value above n breaks the rule, so the input check rejects the matrix before any step runs. No answer is reported for such input.',
  'edge-non-square': 'The matrix must have n rows, and every row must have exactly n values. A ragged or non-square matrix is rejected by the input check, so no answer is given.',
  'complete-set': 'A line is complete when the set of its values has size n. Repeats collapse in a set, so a repeated value leaves a gap. Counting the set is therefore enough to decide completeness.',
  'size-test': 'Instead of testing each number from 1 to n, the method counts the distinct values. Because every value is already in range, a count of n means every number appears. This keeps the check to one pass per line.',
  'early-stop': 'One incomplete line decides the whole answer. Once it is found, the rest of the matrix does not need to be read. The trace stops at that line.',
  'sort-each-line': 'Sorting each line and comparing it with 1 to n also works. It costs more per line than a set, because sorting takes extra time. The answer is the same.',
  'seen-flags': 'A flag array of size n can record which values have appeared in a line. This is also correct, and it avoids hashing. It needs a fresh array for every line.',
  'brute-pairs': 'Comparing every pair of cells in a line finds repeats directly. It is correct but slower, because each line needs many comparisons. It is useful mainly as a check on the other methods.',
  'chosen-strategy': 'Build a set for each row and each column, and check that its size is n. Each cell is read once for its row set and once for its column set. This is the simplest method that is still efficient.',
  'row': 'Each row pass reads one row into a set. The message reports how many distinct values the row holds and how many the column holds so far.',
  'column': 'The same pass also builds the column set for index i. Reading the column down the matrix shows which values are missing from it.',
  'fail': 'A line with fewer than n distinct values fails the check. The matrix is not valid, so the answer is false.',
  'done': 'When no line has failed, every row and column holds the values 1 to n. The answer is true.',
}

// Frames for an implementation scene: the trace frames whose phase matches the scene.
const IMPLEMENTATION = { row: 'row', column: 'row', fail: 'fail', done: 'done' }

function lineFor(step, kind) {
  const rows = step.rows ?? []
  return kind === 'column' ? rows[rows.length - 1] : rows[rows.length - 2]
}

// One beat per matching frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => (frame.kind ?? frame.phase) === phase) : []
    if (steps.length) {
      return steps.map(step => {
        if (scene.id === 'column') {
          const line = lineFor(step, 'column')
          return { title: scene.title, narration: `Column ${step.current} reads ${line?.values ?? ''}. Missing from column ${step.current}: ${line?.missing ?? 'none'}.`, step }
        }
        if (scene.id === 'row') {
          const line = lineFor(step, 'row')
          return { title: scene.title, narration: `${step.message} Missing from row ${step.current}: ${line?.missing ?? 'none'}.`, step }
        }
        return { title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }
      })
    }
    return [{ title: scene.title, narration: scene.id === 'fail' ? 'Every row and column is complete for this input, so this step does not run.' : TEXT[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
