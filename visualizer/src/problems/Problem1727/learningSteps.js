// Pure learning-step data for Problem 1727. No JSX here: the React scenes live in LearningScenes.jsx.

// Edge inputs authored for this visual. None repeats an example from algorithm.js.
export const edgeExamples = [
  { id: 'edge-all-zero', label: 'All zeros', input: '[[0,0,0],[0,0,0]]' },
  { id: 'edge-single-row', label: 'Single row with gaps', input: '[[1,0,1,1]]' },
  { id: 'edge-single-column', label: 'Column with a gap', input: '[[1],[1],[0],[1]]' },
  { id: 'edge-solid-rectangle', label: 'Solid rectangle', input: '[[1,1,1],[1,1,1]]' },
  { id: 'edge-broken-run', label: 'Zero breaks one column', input: '[[1,1,0,1],[1,0,1,1],[1,1,1,0]]' },
  { id: 'edge-single-cell', label: 'One lonely one', input: '[[1]]' },
];

// Static narration for scenes that do not depend on a trace.
const STATIC = {
  'input-output': 'The input is a matrix of 0s and 1s. The output is the largest area of a block that holds only 1s after you reorder the columns. Rows keep their order.',
  goal: 'A candidate is a band of consecutive rows and a set of columns where every cell is 1. Its score is the number of rows times the number of columns. Column order is free, so only the count of all-one columns in a band matters.',
  'req-rearrange': 'Columns may be placed in any order, so all-one columns in a band can be moved next to each other. Rows cannot be reordered. This is why the answer does not depend on where the ones sit in a column order.',
  'req-band': 'The rows of a candidate must be consecutive, because the heights only extend upward through adjacent rows. A band of one row is always allowed. Every candidate has a height of at least 1.',
  'edge-all-zero': 'If every cell is 0, no rectangle contains a 1, so the answer is 0. Every column height stays at 0, so every area is 0. The code still scans each row and returns 0.',
  'edge-single-row': 'With a single row, each 1 has a height of 1 and each 0 has a height of 0. Rearranging columns puts all the ones side by side, so the answer is the number of ones. Sorting the heights handles this without a special case.',
  'edge-single-column': 'With one column, reordering does nothing. The answer is the longest run of consecutive ones in that column. Each row updates only one height, and the best area is that height times 1.',
  'edge-solid-rectangle': 'When every cell is 1, every column reaches the full height. The sorted heights are all equal, so the last row gives rows times columns. This checks that the area uses the count j plus 1 of columns.',
  'edge-broken-run': 'A 0 resets that column height to 0 for the current row, so an earlier run cannot continue through it. The other columns keep their heights. A reset in one column does not change the heights of its neighbours.',
  'edge-single-cell': 'A matrix with one 1 and the rest 0s has one column of height 1, so the answer is 1. The best area starts at 0 and only rises when a larger area appears. This is the smallest nonzero answer.',
  'intuition-stack': 'For a fixed bottom row, each column has a height: how many consecutive 1s it has going upward. A rectangle of height k needs k adjacent rows where each chosen column holds a 1. The height captures exactly that.',
  'intuition-reorder': 'Because columns can be rearranged, you do not care which columns are adjacent. Choosing the tallest j plus 1 columns gives a rectangle whose height is the shortest of those columns. That is the sorted height at position j.',
  'intuition-sweep': 'Sweep the rows from top to bottom and update the heights each time. For each row, check every possible width using the sorted heights. The best answer over all rows is the best area found.',
  'alt-brute-bands': 'Try every band of consecutive rows. For each band, count the columns that are all ones inside it and multiply by the band height. The method is correct, but it repeats the column check for every band.',
  'alt-enumerate-rectangles': 'Try every combination of rows and every subset of columns. Because columns can be chosen freely, the number of column subsets grows exponentially. It is only practical for very small matrices.',
  'alt-fixed-order': 'Keep the original column order and look only for contiguous columns. This misses cases where rearranging would place two tall columns together. It gives wrong answers for this problem.',
  'chosen-sorted-heights': 'For each row, sort the column heights from tallest to shortest. Position j gives a rectangle of width j plus 1 and height equal to the j-th sorted height. This is the approach the visual follows.',
};

const IMPLEMENTATION = new Set(['heights', 'sort', 'area', 'done']);

function sentences(...parts) {
  return parts.join(' ');
}

// Narration for one trace phase. Each beat is drawn from the frames of that phase.
function implementationBeats(scene, run) {
  const frames = run.frames.filter(frame => frame.phase === scene.id);
  return frames.map(frame => {
    const row = frame.row + 1;
    let narration;
    if (scene.id === 'heights') {
      narration = sentences(
        `Row ${row} is the current row.`,
        `Column heights are [${frame.snapshot.h.join(', ')}]: a 1 adds one to the run above, and a 0 resets that column to zero.`,
      );
    } else if (scene.id === 'sort') {
      narration = sentences(
        `The heights of row ${row} are sorted from tallest to shortest: [${frame.sorted.join(', ')}].`,
        'Columns can be rearranged, so the tallest stacks can be placed side by side in any order.',
        'The sorted list puts the best candidates first.',
      );
    } else if (scene.id === 'area') {
      const width = frame.j + 1;
      narration = sentences(
        `${width} column${width === 1 ? '' : 's'} of height ${frame.sorted[frame.j]} form a rectangle with area ${frame.area}.`,
        'Each of those columns is at least that tall, so they can be placed together.',
        `The best area so far is ${frame.snapshot.best}.`,
      );
    } else {
      narration = sentences(
        `The largest area over all rows is ${run.result}.`,
        run.result === 0 ? 'There is no 1 in the matrix, so no rectangle exists.' : 'Every row was checked with its sorted heights.',
      );
    }
    return { title: scene.title, narration, step: frame };
  });
}

// Every scene yields at least one beat, with or without a run.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.has(scene.id)) {
    if (!run) return [{ title: scene.title, narration: 'Enter a valid matrix to see this phase run on your input.' }];
    const beats = implementationBeats(scene, run);
    return beats.length ? beats : [{ title: scene.title, narration: 'This phase has no frame for the current input.' }];
  }
  const narration = STATIC[scene.id];
  return [{ title: scene.title, narration: narration ?? scene.title }];
}
