// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this guide, not copied from any problem statement.
export const edgeExamples = {
  single: 'A',
  runsOfTwo: 'AABBA',
  alternating: 'ABABAB',
  bobAhead: 'BBBBAAA',
  longRun: 'AAAAAA',
  maxLength: 'A'.repeat(30) + 'B'.repeat(30),
}

// Implementation scenes draw their beats from the trace frames with this phase.
const PHASE_FOR_SCENE = {
  'count-moves': 'start',
  'inspect-window': 'window',
  'return-result': 'done',
}

const WHY = {
  'count-moves': 'Both players start with no removable pieces, so the counters begin at zero.',
  'inspect-window': 'Each window of three neighbours decides whether its middle piece is a legal move for its owner.',
  'return-result': 'Once every window has been counted, the answer depends only on which player has more moves.',
}

const TEXT = {
  'input-output': 'The input is a string of letters A and B, one per piece, from 1 to 60 pieces. The answer is true when Alice wins and false when Bob wins or the game is tied.',
  'expected-answer': 'Each piece in the interior can be removed only under one condition, and each removal is a move for the owner of that colour. The answer is the comparison of the two move counts.',
  'removal-rule': 'A piece may be removed only when it is not at either end and both of its neighbours have its colour. Such a piece gives one move to the owner of that colour. Removing a piece can change which pieces are removable later.',
  'edge-empty': 'The problem needs at least one piece, and the visualizer rejects an empty string before any step runs. Without a piece there is no move to count.',
  'edge-invalid-letter': 'Only the letters A and B are valid pieces. Any other character is rejected by the input check before the trace is built.',
  'run-owns-moves': 'A run is a block of pieces with the same colour, and every interior piece of a run of length L is a possible move. The owner of that colour takes the move, so a longer run gives more moves.',
  'endpoints-stay': 'The first and last piece of a run have only one neighbour of their colour, so they are never removable. Removing interior pieces therefore never removes a run endpoint.',
  'independent-budgets': 'Each run contributes its own number of moves, and removing pieces in one run does not change the count of another run. Alice’s total and Bob’s total can be compared directly.',
  'game-search': 'Searching every game tries each legal removal and checks whether the opponent can then win. It is correct, but the number of positions grows very quickly with the length of the line.',
  'window-scan': 'Scanning each window once looks at every interior piece and its two neighbours in a single pass. It is correct and takes about one step per piece.',
  'run-lengths': 'Grouping the line into runs and adding max(0, L - 2) for each run gives the same totals as the window scan. It explains the answer in terms of run lengths.',
  'chosen-strategy': 'Scan each window once and count moves for each colour. This is simple, linear, and matches the rule directly.',
}

const EDGE = {
  'edge-single-piece': { text: 'One piece has no interior position, so it cannot be removed.', example: 'single' },
  'edge-runs-of-two': { text: 'A run of length two has two endpoints and no interior piece, so it gives no moves.', example: 'runsOfTwo' },
  'edge-alternating': { text: 'When colours alternate, no interior piece has two neighbours of its colour, so there is no legal move.', example: 'alternating' },
  'edge-bob-ahead': { text: 'Bob’s longer run gives him more moves than Alice, so Alice does not win.', example: 'bobAhead' },
  'edge-long-run': { text: 'A single run of length six gives four interior moves to its owner, so Alice wins.', example: 'longRun' },
  'edge-tie-max-length': { text: 'At the maximum length of sixty, two runs of thirty each give equal move counts. Alice runs out first in a tie, so the answer is false.', example: 'maxLength' },
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[scene.id]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `This input has no frame for ${scene.title.toLowerCase()}, so the step is skipped.` }]
  }
  if (EDGE[scene.id]) {
    const { text, example } = EDGE[scene.id]
    const { result } = buildTrace(edgeExamples[example])
    return [{ title: scene.title, narration: `${text} For this example the answer is ${result ? 'true' : 'false'}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
