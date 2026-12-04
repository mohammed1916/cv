// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Eight rows of the 8 by 8 board. Rows not given are empty.
const grid = rowsByIndex => Array.from({ length: 8 }, (_, r) => rowsByIndex[r] ?? '........')

// Six authored boards. Edge scenes reuse them with a different move or colour where noted in EDGE_CASES.
export const edgeExamples = {
  singleFlank: { board: grid({ 4: '.BW.....' }), rMove: 4, cMove: 0, color: 'W' },
  runToEdge: { board: grid({ 2: '.BBBBBBB' }), rMove: 2, cMove: 0, color: 'W' },
  ownNeighbour: { board: grid({ 6: '..WW....' }), rMove: 6, cMove: 1, color: 'W' },
  cornerDiagonal: { board: grid({ 1: '.B......', 2: '..W.....' }), rMove: 0, cMove: 0, color: 'W' },
  gapStops: { board: grid({ 0: '.B.W....' }), rMove: 0, cMove: 0, color: 'W' },
  longRun: { board: grid({ 7: '.BBBBBBW' }), rMove: 7, cMove: 0, color: 'W' },
}

// Each requirement edge case has its own scene. `legal` is the answer the scene describes; a test checks it against the solver.
const EDGE_CASES = {
  'edge-run-open': { example: 'runToEdge', legal: false, text: 'An opponent run that reaches the board edge has no closing cell, so this direction captures nothing.' },
  'edge-own-neighbour': { example: 'ownNeighbour', legal: false, text: 'A same-colour cell right next to the move closes nothing, because the walk needs at least one opposite cell first.' },
  'edge-corner-diagonal': { example: 'cornerDiagonal', legal: true, text: 'From the corner (0, 0) only three directions exist, and the diagonal one closes: one B cell, then a W cell.' },
  'edge-gap-stops-ray': { example: 'gapStops', legal: false, text: 'A free cell ends the walk. The opposite cell before it cannot close a line because the closing cell is empty.' },
  'edge-single-flank': { example: 'singleFlank', legal: true, text: 'One opposite cell is enough when the next cell along the ray is the mover’s colour.' },
  'edge-long-run': { example: 'longRun', legal: true, text: 'A run of six opposite cells is still one line. The closing cell at the far end makes the move legal.' },
  'edge-colour-swap': { example: 'cornerDiagonal', color: 'B', legal: false, text: 'The same board answers differently for the other colour: the diagonal B cell now matches the mover, so nothing is flanked.' },
  'edge-no-neighbour': { example: 'singleFlank', rMove: 7, cMove: 7, legal: false, text: 'A move with no neighbours has no opposite cell to walk over, so no direction can close.' },
}

// The board input behind an edge scene.
export function edgeInput(sceneId) {
  const spec = EDGE_CASES[sceneId]
  if (!spec) return null
  const base = edgeExamples[spec.example]
  return { board: base.board, rMove: spec.rMove ?? base.rMove, cMove: spec.cMove ?? base.cMove, color: spec.color ?? base.color }
}

export function edgeLegal(sceneId) {
  return EDGE_CASES[sceneId]?.legal
}

const FRAME_PHASES = {
  rays: ['rays'],
  done: ['done'],
}

const TEXT = {
  'input-output': 'The board is 8 by 8, and each cell is free, white or black. The input gives a move cell and your colour, and the answer is legal or not legal.',
  'expected-answer': 'The answer is yes when some direction from the move cell is a line of opposite colour ending in a cell of your colour. The answer is no otherwise.',
  'flank-rule': 'A line here means a walk from the move cell over one or more opposite-colour cells. It is legal only if the walk ends on a cell of your colour.',
  'walk-from-move': 'Only lines that start at the move cell matter, so the method walks outward from that one cell. Each walk looks at one direction at a time.',
  'stop-on-first-non-opposite': 'Each walk stops at the first cell that is not the opposite colour. That cell decides the outcome: your colour closes the line, and anything else does not.',
  'closing-cell': 'A walk closes only when it has passed at least one opposite cell and then reaches your colour. Passing zero opposite cells never closes a line.',
  'enumerate-lines': 'One alternative lists every line of three or more cells on the board and checks each one for the move. It is correct but does far more work than the eight walks needed.',
  'apply-then-rescan': 'Another alternative places the piece and rescans the whole board for new lines. It is simple to explain, but it scans 64 cells to answer a question about eight rays.',
  'walk-eight-rays': 'A third option is the same walk as the chosen method, written as eight separate checks. It has the same cost, so the choice is about clarity rather than speed.',
  'chosen-strategy': 'Walk the eight directions from the move cell. Each walk is at most seven cells long, so the total work is a small fixed amount.',
}

const RAY_TEXT = 'Each beat is one direction walked from the move cell.'
const DONE_TEXT = 'All eight directions have now been checked.'

// Beats for the walkthrough stages: one per trace frame of the matching phase.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    return steps.map(step => ({
      title: scene.title,
      narration: `${scene.id === 'done' ? DONE_TEXT : RAY_TEXT} ${step.message}`,
      step,
    }))
  }
  if (edgeLegal(scene.id) !== undefined) {
    const answer = edgeLegal(scene.id) ? 'Result: legal.' : 'Result: not legal.'
    return [{ title: scene.title, narration: `${EDGE_CASES[scene.id].text} ${answer}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

