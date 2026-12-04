// Requirement scenes: each fixed input shows one rule the solver handles differently.
// `answerText` is the answer the narration states; the test checks it against buildTrace.
export const EDGE_CASES = {
  'single-value': {
    input: [[5]], answer: [5], answerText: '5',
    body: 'A grid with one cell has one diagonal holding one value, so nothing has to be reordered.',
  },
  'single-row': {
    input: [[7, 8, 9]], answer: [7, 8, 9], answerText: '7, 8, 9',
    body: 'Every cell in a single row sits on its own diagonal, so each diagonal holds one value and the row reads left to right.',
  },
  'single-column': {
    input: [[7], [8], [9]], answer: [7, 8, 9], answerText: '7, 8, 9',
    body: 'A single column also gives one value per diagonal, but the rows run downward, so the values come out top to bottom.',
  },
  'bottom-first-in-diagonal': {
    input: [[1, 2], [3, 4]], answer: [1, 3, 2, 4], answerText: '1, 3, 2, 4',
    body: 'Diagonal 1 holds 2 in the top row and 3 in the bottom row. The bottom-left value comes first, so 3 is read before 2.',
  },
  'short-row-above': {
    input: [[1, 2, 3], [4]], answer: [1, 4, 2, 3], answerText: '1, 4, 2, 3',
    body: 'The second row is shorter, so diagonal 1 holds only two values. The cell that does not exist is skipped rather than treated as zero.',
  },
  'long-late-row': {
    input: [[1], [2], [3, 4, 5, 6]], answer: [1, 2, 3, 4, 5, 6], answerText: '1, 2, 3, 4, 5, 6',
    body: 'The last row is the longest, so it opens diagonals that no earlier row reached. Those diagonals are read after the earlier ones.',
  },
  'repeated-values': {
    input: [[6, 6], [6]], answer: [6, 6, 6], answerText: '6, 6, 6',
    body: 'Equal values are separate cells with separate positions. Each copy is placed by its row and column, not by its value.',
  },
  'negative-values': {
    input: [[-1, -2], [3]], answer: [-1, 3, -2], answerText: '-1, 3, -2',
    body: 'Signs do not change the order, because the rule depends only on positions. The positive 3 sits lower on diagonal 1, so it is read before the negative -2.',
  },
  'fifty-rows': {
    input: Array.from({ length: 50 }, (_, i) => [i + 1]), answer: Array.from({ length: 50 }, (_, i) => i + 1), answerText: '1, 2, 3, ..., 50',
    body: 'Fifty rows of one value each is the largest row count the visual accepts. Every row is a column-zero cell on its own diagonal.',
  },
};

for (const scene of Object.values(EDGE_CASES)) {
  scene.narration = `${scene.body} The answer is ${scene.answerText}.`;
}

// Implementation scenes map to the trace phases they draw from, with one explanatory sentence per beat.
const IMPLEMENTATION = {
  'place-values': { phase: 'bucket', note: 'Only the sum of row and column decides which bucket receives the value.' },
  'next-diagonal': { phase: 'order', note: 'Diagonals are visited in increasing order, so each bucket is read after every smaller one.' },
  'read-diagonal': { phase: 'emit', note: 'Each bucket is read from its last entry, which is the bottom-left cell.' },
  finish: { phase: 'result', note: 'Every value has been read exactly once, so the list is complete.' },
};

const TEXT = {
  'input-output': 'The input is a list of rows, and the rows may have different lengths. The answer lists every value once, walking each anti-diagonal from its bottom-left cell toward its top-right cell.',
  'expected-order': 'Diagonals are visited in increasing order of row plus column. Inside each diagonal the values come from the bottom-left cell upward.',
  'diagonal-key': 'Cells on one anti-diagonal share the same sum of row and column. Moving one step down and one step left keeps that sum fixed. So the sum is a label that tells us which diagonal a cell belongs to.',
  'bucket-then-read': 'The output cannot start until we know every value on a diagonal, because the bottom cell may appear after the top one. A single pass can drop each value into a bucket keyed by its diagonal. Once every value is placed, the buckets can be read in increasing key order.',
  'bottom-first': 'The required order inside a diagonal starts at the bottom-left cell. A pass that goes row by row fills each bucket from its top-right cell downward. Reading each bucket backward therefore gives the required direction.',
  'brute-force-sort': 'List every cell as a record with its diagonal, its row, and its value. Sort the records by diagonal, then by descending row, so the bottom cell comes first. Sorting N records costs O(N log N) time. The code is short, but it does more work than the problem needs.',
  'diagonal-scan': 'Walk every diagonal index d from 0 upward, and for each d visit the rows from bottom to top, reading column d minus the row when that cell exists. This needs no lists, but it checks the whole bounding box. For R rows and C columns that is O(R times (R + C)) checks, which can be far more than the N values when the rows are ragged.',
  'bucket-by-diagonal': 'Put each value into a list keyed by its diagonal, then read the lists in order. Each value is placed once and read once, so the work is linear apart from sorting the distinct diagonal keys. The extra memory is one list per diagonal, which is O(N) in total.',
  'chosen-approach': 'The bucket method does one placement pass and one reading pass over the values. The brute-force sort is shorter to write but adds a log factor. The diagonal scan wastes checks on ragged grids, so the buckets are the approach to build here.',
};

export function getLearningSteps({ scene, run }) {
  const title = scene.title;
  const edge = EDGE_CASES[scene.id];
  if (edge) return [{ title, narration: edge.narration }];
  const impl = IMPLEMENTATION[scene.id];
  if (impl) {
    const frames = (run?.frames ?? []).filter(frame => frame.phase === impl.phase);
    if (frames.length) return frames.map(step => ({ title, narration: `${step.message} ${impl.note}`, step }));
    return [{ title, narration: impl.note }];
  }
  return [{ title, narration: TEXT[scene.id] ?? title }];
}

