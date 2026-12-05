// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

const INF = 2147483647

// Authored teaching grids for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  noGate: [[INF, INF, -1], [-1, INF, INF]],
  walled: [[0, -1, INF]],
  twoGates: [[0, INF, INF], [INF, INF, 0]],
  detour: [[0, -1, INF], [INF, -1, INF], [INF, INF, INF]],
  column: [[INF], [0], [INF], [INF]],
  noEmpty: [[0, -1], [-1, 0]],
}

// Each implementation scene shows the trace frames of one phase from buildTrace.
const TRACE_PHASE = {
  'queue-gates': 'init',
  'take-cell': 'pop',
  'inspect-neighbour': 'inspect',
  'set-distance': 'set',
  'enqueue-room': 'enqueue',
  'result': 'done',
}

// Text beats: two to four sentences each. Scenes with a fixed example name it in the second beat.
const NARRATION = {
  'input-output': [
    'The input is a grid of rows. Each cell is a wall (-1), a gate (0), or an empty room (2147483647).',
    'The output is the same grid, with every reachable empty room replaced by its distance to the nearest gate.',
  ],
  'expected-answer': [
    'For the grid in this run, each empty room now holds its distance to the closest gate.',
    'A room that no gate can reach keeps the empty-room value.',
  ],
  'distance-rule': [
    'Every empty room is filled with the number of moves to its closest gate. A move goes up, down, left or right, and a wall cannot be entered.',
    'The answer is written into the same grid, so the walls and gates never change.',
  ],
  'edge-no-gate': [
    'With no gate, no search can start, so nothing is reached. Every empty room keeps its placeholder value.',
    'The grid in this example has no gate, so the output matches the input exactly.',
  ],
  'edge-walled-room': [
    'A room enclosed by walls has no route to any gate. The search cannot pass through a wall, so that room stays unreached.',
    'In this example the room on the right sits behind a wall and keeps its placeholder value.',
  ],
  'edge-two-gates': [
    'When several gates exist, each room takes the distance to whichever gate is nearest. One search started from all gates gives that minimum directly.',
    'In this grid the gates sit in opposite corners, so each room is closer to one of them.',
  ],
  'edge-detour': [
    'A wall can force a longer route. The distance counts the moves along the real path, not the straight-line gap.',
    'Here the wall in the middle column pushes the search around the bottom row, so the top-right room is six moves from the gate.',
  ],
  'edge-single-column': [
    'A grid with one column has only vertical neighbours. The same rules apply, but there are no left or right moves.',
    'The gate in the middle gives distance one above and below it, and distance two at the bottom.',
  ],
  'edge-no-empty': [
    'If every cell is a wall or a gate, there is no empty room to fill. The search still starts from each gate, but it sets nothing.',
    'The grid comes back unchanged.',
  ],
  'edge-gate-order': [
    'The order in which gates are listed does not change any distance. Gates are queued in row order, but every gate starts at distance zero.',
    'Reordering the gates only changes which equal-distance cell is taken first, not the final values.',
  ],
  'edge-malformed': [
    'Input must be a non-empty rectangular grid whose cells are only -1, 0 or 2147483647. Anything else is rejected before any step runs.',
    'So a ragged row or an unknown value gives an error instead of a trace.',
  ],
  'ripples': [
    'Picture every gate sending out a ripple at the same moment. Each ripple moves one room per step, so the rooms it reaches first are the closest ones.',
    'The first ripple to touch a room gives that room its distance, because no earlier ripple reached it.',
  ],
  'queue-order': [
    'A first-in, first-out queue takes all cells at distance d before any cell at distance d plus one. That order is why the first visit to a room is its final distance.',
    'A later visit can never give a smaller number, so each room is set only once.',
  ],
  'shared-start': [
    'Starting from every gate in one queue merges all the ripples into a single search. A room is reached by whichever gate is nearest.',
    'One pass therefore finds the nearest gate for every room.',
  ],
  'per-room-search': [
    'One option starts a search from each empty room and stops at the first gate it finds. It is correct, but each room may explore much of the grid.',
    'The total work grows with the number of rooms times the number of cells.',
  ],
  'repeat-relaxation': [
    'Another option sets each room to one more than its cheapest open neighbour, then repeats the sweep until nothing changes. It is correct, but it may need many sweeps.',
    'A later sweep can revise rooms that an earlier sweep already set.',
  ],
  'per-gate-search': [
    'A third option runs one search from each gate and keeps the smallest distance seen for each room. It is correct, but it repeats the same cells once per gate.',
    'With many gates, the same rooms are visited again and again.',
  ],
  'chosen-strategy': [
    'Use one multi-source breadth-first search that starts from every gate at once. Each cell is set and queued at most once.',
    'This takes time proportional to the number of cells, with no repeated sweeps.',
  ],
}

const MISSING = [
  'This grid has no step for this phase, because no cell reaches it in this run.',
  'The trace moves on to the next phase without a visible change.',
]

// One beat per matching trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = TRACE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: MISSING.join(' ') }]
  }
  const sentences = NARRATION[scene.id]
  return [{ title: scene.title, narration: sentences ? sentences.join(' ') : scene.title }]
}
