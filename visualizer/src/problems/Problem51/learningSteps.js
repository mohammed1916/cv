// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored board sizes for the edge-case scenes. They are chosen for this lesson, not copied from any problem statement.
export const edgeExamples = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
}

// Number of distinct boards for each authored size, checked against a permutation oracle in the node test.
export const edgeAnswers = {
  one: 1,
  two: 0,
  three: 0,
  four: 2,
  five: 10,
  six: 4,
}

// Which authored size each edge scene draws, and which frame of that trace makes its point.
export const EDGE_SCENES = {
  'edge-one-cell': { key: 'one', test: f => f.phase === 'solution' },
  'edge-two-board': { key: 'two', test: f => f.phase === 'check' && f.attacked === true && f.row === 1 },
  'edge-three-board': { key: 'three', test: f => f.phase === 'check' && f.attacked === true && f.row === 2 },
  'edge-four-board': { key: 'four', test: f => f.phase === 'solution' },
  'edge-mirror-boards': { key: 'four', test: f => f.phase === 'solution' && f.solutionCount === 2 },
  'edge-diagonal-block': { key: 'four', test: f => f.phase === 'check' && f.attacked === true && f.attackers.length > 0 && f.attackers.every(a => a.kind === 'diagonal') },
  'edge-five-board': { key: 'five', test: f => f.phase === 'solution' },
  'edge-six-board': { key: 'six', test: f => f.phase === 'solution' },
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASES_BY_SCENE = {
  'impl-start': ['init', 'start'],
  'impl-candidate': ['candidate'],
  'impl-check': ['check'],
  'impl-place': ['place'],
  'impl-descend': ['descend'],
  'impl-solution': ['solution'],
  'impl-backtrack': ['backtrack'],
  'impl-done': ['done'],
}

// Backtracking makes many frames of one kind; a scene shows the first ones and the walkthrough shows the rest.
export const MAX_TRACE_BEATS = 24

const TEXT = {
  'input-output': 'The input is the board size n, a whole number. The output is every distinct board of n rows where n queens stand with no two attacking each other. Each board is written as n strings, with Q for a queen and a dot for an empty square.',
  'expected-answer': 'Each answer board has exactly one queen in every row and every column. No two queens share a diagonal. The picture shows the first board the search records for the current input, or an empty board when none exists.',
  'rule-no-shared-line': 'Two queens attack each other when they share a row, a column or a diagonal. A valid board has no attacking pair at all. Every board that follows this rule must appear in the answer once.',
  'edge-one-cell': 'With n = 1 the board has one square, and one queen fits on it. Nothing can attack it. The answer is a single board.',
  'edge-two-board': 'With n = 2 any queen in the first row attacks both squares of the second row. The search checks them, finds both attacked and gives up. The answer is an empty list.',
  'edge-three-board': 'With n = 3 the first two rows can hold queens, but the third row is always fully attacked. Every branch ends at that row. The answer is again an empty list.',
  'edge-four-board': 'With n = 4 the search finds its first valid board after several dead ends. Two boards exist in total. The picture shows the moment the first one is recorded.',
  'edge-mirror-boards': 'The two boards for n = 4 are mirror images of each other. They are still different boards, so both are listed. The search does not remove mirrored or rotated copies.',
  'edge-diagonal-block': 'A square can be free in its column and still be attacked. Here only diagonal lines reach the candidate square. The check must look at both diagonals, not only the column.',
  'edge-five-board': 'With n = 5 there are 10 distinct boards. The search keeps going after each recorded board until every column of row 0 has been tried. The picture shows the first board found.',
  'edge-six-board': 'With n = 6 there are only 4 boards, fewer than for n = 5. The number of answers does not grow steadily with n. The search simply records whatever boards exist.',
  'one-queen-per-row': 'Because two queens may not share a row, a full board has exactly one queen in each row. So the search fills rows in order and only picks a column for each. That turns the problem into n small choices.',
  'attack-sets': 'Along one diagonal, row minus column stays the same. Along the other, row plus column stays the same. Keeping three sets, for columns and both diagonal values, answers whether a square is attacked with three lookups.',
  'undo-choice': 'After the search below a queen is finished, the queen is removed. Its column and diagonal values leave the sets. The next column of the same row is then tested on a clean board.',
  'alt-all-placements': 'One way is to choose any n squares of the board and test each choice. The number of choices is huge even for small boards. Almost all of them put two queens in one row.',
  'alt-permutations': 'A better way gives each row one queen in a different column, which is a permutation of the columns. That leaves n factorial boards to test for diagonal attacks. It still builds many boards that fail early.',
  'alt-backtracking': 'Backtracking places queens row by row and stops a branch as soon as a square is attacked. Whole groups of boards are skipped at once. The table compares how many squares it actually tries.',
  'chosen-strategy': 'The chosen method places one queen per row, checks three sets for each square, and undoes every placement. It only explores squares that are still safe. The rest of the story follows this method on the current input.',
}

// The authored trace for an edge scene, and the frame that shows its point.
export function edgeBeatData(sceneId) {
  const { key, test } = EDGE_SCENES[sceneId]
  const sample = buildTrace(edgeExamples[key])
  return { key, sample, frame: sample.frames.find(test) ?? sample.frames.at(-1) }
}

function traceBeats(scene, run, phases) {
  if (!run) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return [{ title: scene.title, narration: `The current input never reaches this step, so it is skipped here. The next scene continues the same trace.` }]
  const shown = frames.slice(0, MAX_TRACE_BEATS)
  return shown.map((step, index) => {
    const more = index === shown.length - 1 && frames.length > shown.length
      ? ` The walkthrough stage shows the other ${frames.length - shown.length} steps of this kind.` : ''
    return { title: scene.title, narration: `${step.why} ${step.message}${more}`, step }
  })
}

// One beat per trace frame for implementation scenes; an authored example for edge scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_BY_SCENE[scene.id]
  if (phases) return traceBeats(scene, run, phases)
  if (EDGE_SCENES[scene.id]) {
    const { key, frame } = edgeBeatData(scene.id)
    return [{ title: scene.title, narration: TEXT[scene.id], example: key, frame }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
