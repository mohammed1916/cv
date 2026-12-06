// Guided-story scenes for N-Queens. Every picture is drawn from frames of the same trace the walkthrough uses,
// and the board is the registered NQueensScene, so the picture matches the highlighted pseudocode line.
import NQueensScene from './NQueensScene';
import { buildTrace } from './algorithm.js';

// Sample board used when the learner's own run never reaches a scene's decision (for example, n = 2 has no solution).
const SAMPLE_N = 4;

// Authored edge boards. Each scene shows the frame that makes its point.
const EDGE_EXAMPLES = {
  'edge-one-cell': { n: 1, test: f => f.phase === 'solution' },
  'edge-no-solution': { n: 2, test: f => f.phase === 'backtrack' },
  'edge-small-board': { n: SAMPLE_N, test: f => f.phase === 'solution' },
};

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-candidate': frame => frame.phase === 'candidate',
  'impl-check': frame => frame.phase === 'check',
  'impl-place': frame => frame.phase === 'place',
  'impl-descend': frame => frame.phase === 'descend',
  'impl-solution': frame => frame.phase === 'solution',
  'impl-backtrack': frame => frame.phase === 'backtrack',
  'impl-done': frame => frame.phase === 'done',
};

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The search starts with an empty board and empty sets, then calls place(0) to fill row 0.',
  'impl-candidate': 'Inside the loop, each column of the current row is tried in order. The highlighted square is the one under consideration.',
  'impl-check': 'The square is skipped when its column, or its row minus column or row plus column value, is already in a set. The matching queens are outlined on the board.',
  'impl-place': 'A safe square gets a queen, and its column and both diagonal values are added to the sets.',
  'impl-descend': 'The search moves to the next row with this queen in place, so every later check sees it.',
  'impl-solution': 'The recursion reached row n, so every row holds a queen and the board is copied into the answer.',
  'impl-backtrack': 'The queen is removed and its column and diagonal values are deleted from the sets, so the next column can be tested.',
  'impl-done': 'Every row has been tried, so the recorded boards are the complete answer.',
};

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is the board size n, a whole number. The output is every distinct board of n by n where n queens fit with no two attacking each other. Each board is a list of n strings, with Q for a queen.',
  'expected-answer': 'An answer is a complete placement with exactly one queen in every row and every column, and no two queens on a shared diagonal. The order of the boards in the answer is not the point; the set of valid boards is.',
  'req-one-per-row': 'Each row must hold exactly one queen, so the search decides one row at a time. Within a row it only has to pick a column.',
  'req-attack-lines': 'Two queens attack each other along a column, or along a diagonal. Row minus column is constant on one diagonal, and row plus column is constant on the other. Those two values are what the sets track.',
  'req-undo': 'Every choice is undone before the next column is tried. Without the undo, queens from abandoned branches would keep blocking squares.',
  'edge-one-cell': 'With n = 1 a single queen fits on the single square. The search finds one solution and nothing is blocked.',
  'edge-no-solution': 'With n = 2 every row runs out of safe columns after a few placements. The search backtracks each time and finds no solution, so the answer is an empty list.',
  'edge-small-board': 'With n = 4 there are two distinct solutions. The search explores several branches and removes queens along the way, which shows the full loop of checking, placing, descending and undoing.',
  'intuition-sets': 'Checking a square against every queen would take time proportional to the board. Sets answer the question for a column or a diagonal in constant time, so each candidate is a quick lookup.',
  'chosen-strategy': 'The chosen approach places one queen per row, checks three sets for each candidate, and undoes each placement. It explores only the squares that remain safe, which is why pruning keeps most branches small.',
};

function pickFrame(run, test) {
  const own = run.frames.find(test);
  if (own) return { run, frame: own };
  const sample = buildTrace(SAMPLE_N);
  return { run: sample, frame: sample.frames.find(test) };
}

// Frames that match one kind of decision become one beat each, so every step lines up with a code line.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const filter = IMPLEMENTATION_FILTERS[scene.id];
  if (filter) {
    const frames = run.frames.filter(filter);
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame, run }));
  }
  const text = SCENE_TEXT[scene.id];
  if (!text) return [];
  if (EDGE_EXAMPLES[scene.id]) {
    const { n, test } = EDGE_EXAMPLES[scene.id];
    const edge = buildTrace(n);
    return [{ title: scene.title, narration: text, frame: edge.frames.find(test), run: edge }];
  }
  const { run: sceneRun, frame } = scene.id === 'req-attack-lines'
    ? pickFrame(run, f => f.phase === 'check' && f.attacked === true)
    : pickFrame(run, f => f.phase === 'init');
  return [{ title: scene.title, narration: text, frame, run: sceneRun }];
}

export default function LearningScenes({ scene, beat, run }) {
  const { frame } = beat ?? {};
  const sceneRun = beat?.run ?? run;
  if (!frame || !sceneRun) return null;
  return <div className="guided-learning__visual" aria-label={`Visual for ${scene.title}`}>
    <NQueensScene run={sceneRun} step={frame} />
  </div>;
}
