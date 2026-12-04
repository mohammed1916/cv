// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching grids for the edge-case scenes. They are invented here, not copied from any problem statement.
export const edgeExamples = {
  single: { grid: [[0]], stampHeight: 1, stampWidth: 1 },
  isolated: { grid: [[0, 1, 0]], stampHeight: 1, stampWidth: 2 },
  strip: { grid: [[0, 0, 1, 0, 0]], stampHeight: 1, stampWidth: 2 },
  allOccupied: { grid: [[1, 1], [1, 1]], stampHeight: 2, stampWidth: 2 },
  cornerBlocked: { grid: [[0, 0], [0, 1]], stampHeight: 2, stampWidth: 2 },
  open: { grid: [[0, 0, 0], [0, 0, 0], [0, 0, 0]], stampHeight: 2, stampWidth: 2 },
}

// One entry per requirement edge-case scene: the input it shows, the answer it must produce, and its narration.
export const edgeScenes = {
  'edge-single-cell': {
    input: edgeExamples.single, result: true,
    narration: 'The grid is one empty cell and the stamp is one cell, so the stamp fits exactly. The only empty cell is covered, so the answer is true. A grid this small still follows the same rule as a large one.',
  },
  'edge-unit-stamp': {
    input: { ...edgeExamples.isolated, stampWidth: 1 }, result: true,
    narration: 'A one-by-one stamp fits on any empty cell, even one with occupied neighbours. Each empty cell is covered by its own stamp. The answer is true.',
  },
  'edge-isolated-cell': {
    input: edgeExamples.isolated, result: false,
    narration: 'The middle occupied cell blocks both two-cell stamps that could reach the empty cells on either side. Those empty cells have no legal stamp, so the answer is false. One uncovered empty cell is enough to fail.',
  },
  'edge-thin-strip': {
    input: edgeExamples.strip, result: true,
    narration: 'The occupied cell splits the row into two pieces of two empty cells each. Each piece holds one legal two-cell stamp, so every empty cell is covered. The answer is true.',
  },
  'edge-all-occupied': {
    input: edgeExamples.allOccupied, result: true,
    narration: 'No stamp can be placed anywhere, but there are no empty cells that need covering. With nothing to cover, the answer is true. Obstacles never need a stamp.',
  },
  'edge-corner-blocked': {
    input: edgeExamples.cornerBlocked, result: false,
    narration: 'The only two-by-two stamp that could cover the top-left empty cell also contains the occupied cell. That cell has no legal stamp, so the answer is false.',
  },
  'edge-whole-grid-stamp': {
    input: { ...edgeExamples.open, stampHeight: 3, stampWidth: 3 }, result: true,
    narration: 'The stamp is exactly as large as the grid, so there is one placement and it covers every cell. Every empty cell is covered, and the answer is true.',
  },
  'edge-overlap-shared': {
    input: edgeExamples.open, result: true,
    narration: 'Several two-by-two stamps overlap on the middle cells. Overlap is allowed, so a cell covered by two stamps is still covered. The answer is true.',
  },
}

export const TEXT = {
  'input-output': 'The input is a grid of 0 for an empty cell and 1 for an occupied cell, plus the stamp height and width. The output is true when every empty cell can be covered by stamps placed fully on empty cells, and false otherwise. Stamps may overlap, but they may never cover an occupied cell.',
  'expected-answer': 'For the current input, the answer is decided by whether every empty cell lies inside at least one legal stamp. A single empty cell with no legal stamp decides the answer as false. The grid is otherwise checked in full.',
  'stamp-rule': 'A stamp may be placed only where its whole rectangle is empty. Stamps may overlap, so a cell can be covered more than once without harm. The only failure is an empty cell that no legal stamp reaches.',
  'two-checks': 'Two questions are needed for each stamp position: is the rectangle free, and which empty cells does it reach. Answering the first question quickly keeps the whole search manageable. The second question is then answered for the positions that pass.',
  'overlap-free': 'Overlap is allowed, which means coverage only has to be positive for each empty cell. A cell with two legal stamps needs no extra care. The question is only whether at least one legal stamp reaches it.',
  'coverage-count': 'A difference array records where each legal stamp starts and stops in each row and column. One running pass turns those marks into a coverage count for every cell. A zero count on an empty cell is the failure to look for.',
  'brute-cell': 'For each empty cell, try every stamp position that could cover it and check each one by scanning its cells. This is correct and easy to follow. Its work grows quickly because each check rescans a whole rectangle.',
  'brute-rect': 'Check every stamp position by scanning its rectangle for occupied cells, then mark the cells of each legal stamp directly. This removes the per-cell search. Scanning each rectangle still repeats work that prefix sums could share.',
  'prefix-diff': 'Prefix sums answer any rectangle occupancy question in constant time, and a difference array adds each legal stamp in constant time. Together they make a single pass over placements followed by a single pass over cells. This is the approach used for the trace.',
  'chosen-strategy': 'Use prefix sums to test each stamp position, a difference array to add its coverage, and one running pass to read coverage per cell. Each step touches each grid position a fixed number of times.',
  'result': 'The final step returns true only when no empty cell has zero coverage. The answer depends on every empty cell, so one uncovered cell decides it.',
}

// Trace phases, in the order the implementation scenes present them.
const PHASE_TEXT = {
  prefix: 'Prefix sums count occupied cells inside any rectangle in constant time.',
  place: 'A stamp corner is legal only when its whole rectangle holds no occupied cell.',
  cover: 'The difference array becomes coverage counts, and every empty cell must have a count above zero.',
  done: 'The answer is true only when no empty cell is left uncovered.',
}

const FRAME_PHASES = {
  'prefix-counts': 'prefix',
  'place-stamps': 'place',
  'check-coverage': 'cover',
  'return-result': 'done',
}

// One beat per frame for the implementation scenes; a text beat when no frame matches or no run exists.
export function getLearningSteps({ scene, run }) {
  const phase = FRAME_PHASES[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => (frame.kind ?? frame.phase) === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: PHASE_TEXT[phase] }]
  }
  if (edgeScenes[scene.id]) return [{ title: scene.title, narration: edgeScenes[scene.id].narration }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
