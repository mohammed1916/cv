// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  oneCellLeft: { n: 3, artifacts: [[0, 0, 1, 2]], dig: [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1]] },
  single: { n: 1, artifacts: [[0, 0, 0, 0]], dig: [[0, 0]] },
  elsewhere: { n: 4, artifacts: [[1, 1, 2, 2]], dig: [[0, 0], [3, 3], [0, 3]] },
  duplicates: { n: 3, artifacts: [[0, 0, 1, 0]], dig: [[0, 0], [0, 0], [0, 0]] },
  shared: { n: 3, artifacts: [[0, 0, 0, 1], [0, 1, 1, 1]], dig: [[0, 0], [0, 1]] },
  fullRow: { n: 2, artifacts: [[1, 0, 1, 1], [0, 0, 0, 0]], dig: [[1, 0], [1, 1], [0, 0]] },
}

// Edge cases derived from the examples above, so each scene still uses an authored input.
export const derivedExamples = {
  noDigs: { ...edgeExamples.single, dig: [] },
  nearMiss: { ...edgeExamples.oneCellLeft, dig: [...edgeExamples.oneCellLeft.dig, [2, 2]] },
}

// Count dug cells per artifact. The answer is the number of artifacts whose every cell is dug.
export function coverage({ artifacts, dig }) {
  const dugSet = new Set(dig.map(([r, c]) => `${r},${c}`))
  const rows = artifacts.map(([r1, c1, r2, c2]) => {
    let dug = 0
    for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) if (dugSet.has(`${r},${c}`)) dug++
    const area = (r2 - r1 + 1) * (c2 - c1 + 1)
    return { rect: [r1, c1, r2, c2], dug, area, ok: dug === area }
  })
  return { rows, answer: rows.filter(row => row.ok).length }
}

const FRAME_PHASE = {
  'dug-cells': 'start',
  'check-artifacts': 'check',
  'return-count': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON object with n, artifacts and dig. The grid has n rows and n columns, each artifact is a rectangle [r1, c1, r2, c2], and each dug cell is [row, col]. The output is the number of artifacts that can be extracted.',
  'expected-answer': 'An artifact counts only when every cell in its rectangle has been dug. The answer is the number of artifacts that pass this test.',
  'rule-whole-rectangle': 'An artifact is extractable only when every cell in its rectangle has been dug. One undug cell inside the rectangle keeps the whole artifact buried.',
  'store-dug-set': 'Each dig is one cell, so store the dug cells in a set keyed by row and column. A lookup then takes one step, and a repeated dig adds nothing new.',
  'count-per-artifact': 'To judge one artifact, count how many cells of its rectangle are in the set. It lifts only when that count equals the rectangle area, which is width times height.',
  'why-not-total': 'Counting every dug cell on the grid says nothing about one artifact, because digs may fall outside it. Each artifact needs its own count against its own area.',
  'scan-rectangle': 'Scan each artifact cell by cell and look every cell up in the dug set. This is direct and correct, and the work is the total artifact area plus the number of digs.',
  'prefix-sums': 'Build a two-dimensional prefix sum over the dug grid, then read any rectangle count in constant time. It is faster for large grids, but it adds an array to build and index.',
  'total-count': 'Summing all dug cells and comparing that total with all artifact areas looks shorter, but it can match by accident. Digs inside one artifact can hide gaps in another, so this method is wrong.',
  'chosen-strategy': 'Use the dug set with a direct rectangle scan. This visualization caps the grid at 6 by 6, so the simple check is fast and easy to verify.',
  'dug-cells': 'The first operation builds the dug set. Each dug cell becomes one "row,col" key, so repeated digs collapse into a single entry.',
  'check-artifacts': 'Each artifact is checked in turn. Its dug cells are counted and compared with its area, and an artifact that matches is added to the answer.',
  'return-count': 'After every artifact has been checked, the running count is the answer. It is returned without any further work.',
}

const EDGE = {
  'edge-one-cell-left': 'One artifact covers a block of six cells, and five of them are dug. The undug cell at row 1, column 2 keeps the whole artifact buried, so the answer is 0.',
  'edge-single-cell': 'A single-cell artifact is a rectangle of area one. One dig on that cell is enough to lift it, so the answer is 1.',
  'edge-elsewhere': 'Every dig falls outside the artifact rectangle, so none of its cells are dug. Digging elsewhere does not uncover the artifact, so the answer is 0.',
  'edge-duplicates': 'Three dig operations all hit the same cell. The artifact has two cells and only one is dug, so counting raw dig operations would be wrong. The answer is 0.',
  'edge-shared': 'Both artifacts include the dug cell at row 0, column 1. That dug cell counts for each artifact that covers it, but the second artifact still has an undug cell, so the answer is 1.',
  'edge-full-row': 'An artifact on the bottom edge is fully dug, and a single-cell artifact in the top corner is dug too. Both count, so the answer is 2.',
  'edge-no-digs': 'With an empty dig list, no cell is dug. Every artifact has at least one undug cell, so the answer is 0.',
  'edge-near-miss': 'A dug cell outside the rectangle does not help. The artifact still misses the cell at row 1, column 2, so the answer is 0.',
}

// Map each edge scene to the input its narration describes.
export const EDGE_INPUTS = {
  'edge-one-cell-left': edgeExamples.oneCellLeft,
  'edge-single-cell': edgeExamples.single,
  'edge-elsewhere': edgeExamples.elsewhere,
  'edge-duplicates': edgeExamples.duplicates,
  'edge-shared': edgeExamples.shared,
  'edge-full-row': edgeExamples.fullRow,
  'edge-no-digs': derivedExamples.noDigs,
  'edge-near-miss': derivedExamples.nearMiss,
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = FRAME_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${TEXT[scene.id]} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
