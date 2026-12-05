// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching grids. None of them is copied from a problem statement.
export const edgeExamples = {
  noFive: [[2, 4], [8, 16]],
  row: [[1, 5, 10]],
  column: [[3], [8], [50]],
  oneCell: [[20]],
  border: [[2, 5], [5, 2]],
  mixed: [[10, 2, 5], [25, 4, 8], [5, 50, 1]],
}

// Factor counts of one value: how many 2s and how many 5s divide it.
export function factorCounts(value) {
  let twos = 0, fives = 0
  for (let v = value; v % 2 === 0; v /= 2) twos++
  for (let v = value; v % 5 === 0; v /= 5) fives++
  return { twos, fives }
}

// The answer for a grid, using the same trace the visualizer runs.
export function answerFor(grid) {
  return buildTrace({ grid }).result
}

export const TEXT = {
  'input-output': 'The input is a rectangle of whole numbers, at most five rows and five columns. The output is the largest number of trailing zeros that the product along one allowed path can have. A path may turn at most once, and it may stop at any cell. The answer is one number.',
  'expected-answer': 'Each cell is a number, and its product along a path decides the zeros. For the grid shown, the best path gives the answer below. The picture and this explanation both come from the same trace.',
  'cornered-rule': 'A path may go straight, or it may bend once at a corner cell. Trailing zeros come in pairs of a 2 and a 5, so the score of a path is the smaller of its total 2s and its total 5s. The best path is the one that maximises that smaller total.',
  'split-counts': 'Multiplying numbers adds their factor counts. So the 2s and the 5s of a path can be totalled separately, and the score is their smaller total. A path with many 2s but few 5s still scores only its 5s.',
  'arms-add-up': 'A corner is one cell with up to two arms, one horizontal and one vertical. Each arm is a straight run to the grid edge, or no arm at all. Totalling the arms is a sum of factor counts along each run.',
  'corner-once': 'The corner cell belongs to both arms, so it must be counted once, not twice. Starting each arm from the corner and adding the corner separately keeps that count right.',
  'all-paths': 'The direct method walks every path with at most one turn from every start cell. It is correct for any grid of this size, but it repeats many shared cells and is slow when the grid grows.',
  'scan-arms': 'Trying each corner with every pair of arms avoids the repeated walks. For each corner, the arms are scanned once, and each pair of arm choices gives one candidate score.',
  'prefix-sums': 'Prefix sums along each row and column let every arm be read in one subtraction. The work then depends on the number of corners, not on the length of each arm.',
  'chosen-strategy': 'Count the 2s and 5s of every cell first, then try each corner with its arms. Each cell is read once for counting and once for each corner it helps form.',
  'setup-factors': 'Every cell is split into its factors of 2 and 5 before any path is tried. The two counts are kept in separate grids, so each path total can be read quickly.',
  'corner-arms': 'Each cell is tried as the corner. The four arm pairs are scored, and the best smaller total is kept as the best so far.',
  'return-best': 'After every corner is tried, the best score found is the answer. No later corner can beat it, so the search stops with that number.',
}

export const EDGE = {
  'edge-no-five': 'This grid has no factor of 5 anywhere. Every path has zero fives, so its smaller total is zero whatever the 2s are.',
  'edge-one-row': 'With one row, every path is a straight run, so no corner bends. The best corner is the middle cell, whose two arms run left and right.',
  'edge-one-column': 'With one column, every path is a straight run up and down. Only the vertical arms are used, and the factor counts add along the column.',
  'edge-one-cell': 'With one cell, the only path is that cell, and it has no arms. Its own smaller count is the answer.',
  'edge-corner-on-border': 'A corner on the edge of the grid has at most one arm in each direction. The arms that would leave the grid simply do not exist.',
  'edge-min-of-two': 'The score is the smaller of the 2s and the 5s, not their sum. Here the 2s are plentiful, but there are no 5s, so the score is zero.',
  'edge-tie-corners': 'Two corners can share the best score. Either one gives the same answer, so the search keeps the first one it finds.',
  'edge-unit-value': 'A cell with the value 1 has no factors of 2 or 5. It adds nothing to either total, so it never changes the score.',
}

const EDGE_EXAMPLE = {
  'edge-no-five': 'noFive',
  'edge-one-row': 'row',
  'edge-one-column': 'column',
  'edge-one-cell': 'oneCell',
  'edge-corner-on-border': 'mixed',
  'edge-min-of-two': 'noFive',
  'edge-tie-corners': 'border',
  'edge-unit-value': 'row',
}

const FRAME_PHASE = {
  'setup-factors': 'setup',
  'corner-arms': 'corner',
  'return-best': 'done',
}

const REASON = {
  setup: 'Counting factors is the first step, because the score depends on both counts.',
  corner: 'A corner is a single cell, so its score is the best of its arm choices.',
  done: 'The largest score seen across all corners is the answer.',
}

// One beat per frame for the implementation scenes (drawn from the trace); a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = FRAME_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: narrateFrame(step, phase), step }))
    return [{ title: scene.title, narration: TEXT[scene.id] }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}

function narrateFrame(step, phase) {
  if (phase === 'setup') return `Counting factors is the first step, because the score depends on both counts. ${step.message} The 2s and 5s of each cell are kept in separate grids, so path totals can be read quickly.`
  if (phase === 'corner') return `A corner is one cell, and its score is the best of its arm choices. ${step.message} Each of the four arm pairs is scored, and the best smaller total is kept.`
  return `The largest score seen across all corners is the answer. ${step.message} No later corner can beat it, so the search stops with that number.`
}

// Edge-case scenes show their authored grid; the tie scene names the example it shares with another scene.
export function edgeExampleFor(sceneId) {
  const key = EDGE_EXAMPLE[sceneId]
  return key ? edgeExamples[key] : null
}

