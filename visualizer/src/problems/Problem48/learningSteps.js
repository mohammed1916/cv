// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching matrices for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  oneCell: [[7]],
  twoByTwo: [[2, 9], [4, 6]],
  negatives: [[-1, 5, 0], [3, -8, 2], [-6, 4, 9]],
  repeated: [[3, 3, 1], [1, 3, 3], [3, 1, 3]],
  fourByFour: [[11, 12, 13, 14], [21, 22, 23, 24], [31, 32, 33, 34], [41, 42, 43, 44]],
}

// Expected matrices after a clockwise quarter turn, checked by the node tests against an index-mapping oracle.
export const edgeAnswers = {
  oneCell: [[7]],
  twoByTwo: [[4, 2], [6, 9]],
  negatives: [[-6, 3, -1], [4, -8, 5], [9, 2, 0]],
  repeated: [[3, 1, 3], [1, 3, 3], [3, 3, 1]],
  fourByFour: [[41, 31, 21, 11], [42, 32, 22, 12], [43, 33, 23, 13], [44, 34, 24, 14]],
}

// The matrix the rule scene draws.
export const RULE_EXAMPLE = [[5, 8, 2], [9, 1, 6], [70, 3, 4]]

// Which authored matrix each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-one-cell': 'oneCell',
  'edge-two-by-two': 'twoByTwo',
  'edge-negatives': 'negatives',
  'edge-repeated-values': 'repeated',
  'edge-four-by-four': 'fourByFour',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'impl-start': ['start'],
  'impl-swap': ['swap-pre', 'swap-post'],
  'impl-reverse': ['reverse-pre', 'reverse-post'],
  'impl-done': ['done'],
}

const TEXT = {
  'input-output': 'The input is a square matrix of integers with n rows and n columns. The task is to turn it a quarter turn clockwise. The same matrix is changed in place, and no second matrix is returned.',
  'expected-answer': 'For the current input, the matrix after the turn is shown below. The first column, read from the bottom up, becomes the first row.',
  'rule-in-place': 'The rotation must change the given matrix itself, using only a few extra variables. Building a new matrix and copying it back is not allowed. In this example the corner value 70 ends in the top-left corner.',
  'edge-one-cell': 'A one-by-one matrix looks the same after any turn. There is no mirror pair to swap, and reversing one value changes nothing.',
  'edge-two-by-two': 'A two-by-two matrix has one mirror pair and two rows. One swap and two short reversals complete the turn.',
  'edge-negatives': 'Negative values and zero move exactly like any other value. Only positions matter, so the steps are the same.',
  'edge-repeated-values': 'Repeated values still move to their new positions. The result can look similar to the input, but every cell is still moved.',
  'edge-four-by-four': 'A larger matrix needs more mirror swaps, one for every pair above the diagonal. The row reversals then finish the turn as before.',
  'intuition-destination': 'After a clockwise quarter turn, the value at row i and column j moves to row j and column n - 1 - i. Every rotation method has to achieve exactly this move.',
  'intuition-transpose': 'Swapping each cell (i, j) with (j, i) mirrors the matrix across its main diagonal. That moves each value from row i, column j to row j, column i. This is halfway to the target position.',
  'intuition-reverse': 'Reversing each row then moves column i to column n - 1 - i. Together with the mirror, every value lands at row j, column n - 1 - i, which is the quarter turn.',
  'alt-copy-matrix': 'One approach writes each value into its new position in a second matrix, then copies it back. It is easy to check, but it uses n squared extra memory and breaks the in-place rule.',
  'alt-four-way-cycle': 'Another approach moves four cells at a time around each square ring. It is in place and touches each cell once, but the index arithmetic is easy to get wrong.',
  'alt-transpose-reverse': 'The third approach mirrors across the diagonal, then reverses every row. Each pass is a simple loop, and the matrix is changed in place.',
  'chosen-strategy': 'Transpose the matrix, then reverse each row. Each cell is visited a constant number of times, so the time is proportional to n squared. The extra memory is one temporary value for each swap.',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The size n is read, and the first pass will mirror the matrix across its main diagonal.',
  'impl-swap': 'Cells (i, j) and (j, i) trade values, so the pair is mirrored.',
  'impl-reverse': 'The second pass reverses one row at a time.',
  'impl-done': 'Every row is reversed, so the matrix has turned a quarter clockwise.',
}

const MISSING_TEXT = {
  'impl-swap': 'The current matrix has one cell, so there is no pair above the diagonal to swap.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) {
    if (!run) return []
    const frames = run.frames.filter(frame => phases.includes(frame.phase))
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
    return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? 'This step does not run for the current input. The next scene continues the same trace.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
