// Authored edge inputs. Each one isolates a rule the requirement and edge scenes explain.
export const edgeExamples = [
  { sceneId: 'edge-all-zero', label: 'All zeros', input: '{"mat":[[0,0,0],[0,0,0]]}', result: 0 },
  { sceneId: 'edge-full-row', label: 'Full row of ones', input: '{"mat":[[1,1,1],[0,0,0],[0,0,0]]}', result: 0 },
  { sceneId: 'edge-single-one', label: 'Single one', input: '{"mat":[[1]]}', result: 1 },
  { sceneId: 'edge-tall-column', label: 'Tall single column', input: '{"mat":[[0],[1],[0],[1]]}', result: 0 },
  { sceneId: 'edge-wide-matrix', label: 'Wide matrix, two lone ones', input: '{"mat":[[0,0,1,0],[1,0,0,0]]}', result: 2 },
]

// Example used by the requirement scenes: one lone one next to two shared ones.
export const mixedExample = { label: 'Mixed three by three', input: '{"mat":[[1,0,1],[0,1,0],[1,0,0]]}', result: 1 }

// Every example the story and the picker use: five edge inputs plus one mixed case, no duplicates.
export const examples = [...edgeExamples.map(({ label, input }) => ({ label, input })), { label: mixedExample.label, input: mixedExample.input }]

const PHASE_OF_STEP = { 'impl-setup': 'setup', 'impl-scan': 'scan', 'impl-check': 'check', 'impl-record': 'record', 'impl-done': 'done' }

const PHASE_SENTENCE = {
  setup: 'The tallies are built once, before any cell is checked.',
  scan: 'The scan now visits cells in row-major order, from top-left to bottom-right.',
  check: 'The check reads the cell value and the two stored tallies, with no re-counting.',
  record: 'This cell qualifies, so the running count goes up by one.',
  done: null,
}

const STATIC = {
  'input-output': 'The input is a matrix of 0s and 1s. The answer is one number: how many cells are special. A special cell holds a 1 and is the only 1 in its row and in its column.',
  'expected-count': 'Every counted cell is a 1 that stands alone in both directions. Cells that share a row or a column with another 1 never add to the count.',
  'req-row-alone': 'A 1 is disqualified when another 1 sits in its row. The row tally counts every 1 in that row, so a 1 is alone in its row only when the tally is exactly 1. Row tallies are the first thing to compute.',
  'req-column-alone': 'The same test applies down the column. A 1 is disqualified when another 1 sits in its column, so the column tally must also be exactly 1. Both tallies must pass before a cell counts.',
  'req-zero-ignored': 'Only cells holding 1 can be special. A 0 never counts, even when its row and column are otherwise empty. Check the value first, then the tallies.',
  'edge-all-zero': 'With no ones at all, there is nothing to qualify. Every cell is a 0, so the scan only reads zeros. The answer is 0.',
  'edge-full-row': 'A full row of ones gives each of its cells a row tally of 3, so none of them is alone in the row. The columns each hold one 1, but that does not rescue them. The answer is 0.',
  'edge-single-one': 'A one-by-one matrix holding a 1 has a row tally of 1 and a column tally of 1, so that single cell is special. The answer is 1. This is the smallest case where a 1 qualifies.',
  'edge-tall-column': 'Here each row has one 1, but both 1s share column 0, so the column tally is 2. Every 1 shares its column with another, so nothing qualifies and the answer is 0. Tall shapes use the same tally rule as square ones.',
  'edge-wide-matrix': 'In a two-by-four matrix, the 1 in row 0 and the 1 in row 1 each sit alone in their row and column, so both count. The answer is 2. Rectangular matrices need no special handling because the tallies use the real lengths.',
  'intuition-tally': 'Re-counting a row every time you visit one of its cells wastes work. Counting each row and column once, before the scan, turns every later check into a lookup. The tallies are the summary that makes the scan cheap.',
  'intuition-constant-check': 'Once the tallies exist, a cell is tested with three reads: its value, its row tally, and its column tally. Each test costs constant time no matter how large the matrix is. Most cells fail the first read because they hold a 0.',
  'intuition-cost': 'Computing the tallies reads each cell once, so setup takes time proportional to the matrix size. The scan then reads each cell once more. The extra space is only one counter per row and per column.',
  'alt-line-scan': 'A direct approach checks each 1 by scanning its whole row and column. That costs about m plus n reads per 1, so a dense matrix repeats many scans. It is correct, but it repeats work the tallies would have saved.',
  'alt-pair-compare': 'Another approach compares every pair of ones and rejects any pair that shares a row or column. With k ones that is about k squared comparisons, which grows fast on a dense grid. It works, but the tallies avoid it entirely.',
  'alt-tally-both': 'This approach precomputes row and column tallies once, then tests each cell in constant time. It reads the grid a fixed number of times and needs only m plus n counters. The implementation below follows this plan.',
  'select-tallies': 'Choose the tally approach. It reads every cell a fixed number of times, and each check is a constant-time lookup. The steps that follow are the same steps the visual traces.',
}

// Narration comes from the same trace frames that drive the walkthrough.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const id = scene.id;
  const phase = PHASE_OF_STEP[id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    if (frames.length === 0) {
      return [{ title: scene.title, narration: `No cell reaches this step for this input. The count stays at ${run.result} and the step is skipped.` }];
    }
    return frames.map(frame => {
      const closing = phase === 'done' ? `The scan is finished and the answer is ${run.result}.` : PHASE_SENTENCE[phase];
      return { title: scene.title, narration: `${frame.message} ${closing}`, step: frame };
    });
  }
  if (id === 'expected-count') return [{ title: scene.title, narration: `For this matrix the answer is ${run.result}. ${STATIC[id]}` }];
  if (id === 'input-output') {
    const rows = run.input.mat.length;
    const cols = run.input.mat[0].length;
    return [{ title: scene.title, narration: `This matrix has ${rows} rows and ${cols} columns of 0s and 1s. ${STATIC[id]}` }];
  }
  return [{ title: scene.title, narration: STATIC[id] ?? scene.title }];
}
