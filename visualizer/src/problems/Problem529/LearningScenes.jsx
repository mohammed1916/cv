// Guided-story scenes for Problem 529. Each beat is one real trace frame from buildTrace in algorithm.js,
// so the picture always matches the board, queue and count that the run produced.
import MinesweeperScene from './MinesweeperScene';

// Scene id in the story -> trace phase in algorithm.js.
const SCENE_PHASES = {
  'mine-check': ['mine_hit'],
  'start-reveal': ['start_bfs'],
  'next-cell': ['process_cell'],
  'count-neighbours': ['count_mines'],
  'number-cell': ['number_cell'],
  'blank-cell': ['blank_cell'],
  'queue-neighbour': ['add_to_queue'],
  'finish': ['done'],
};

const cellName = cell => (cell ? `(${cell[0]}, ${cell[1]})` : 'no cell');

// Narration written for each phase. Numbers come from the frame, not from the text.
const NARRATION = {
  mine_hit: frame => `${cellName(frame.cell)} holds a mine. Mark it X and stop, because nothing else is revealed.`,
  start_bfs: frame => `${cellName(frame.cell)} is empty, so reveal it as B and put it at the start of the queue.`,
  process_cell: frame => `Take ${cellName(frame.cell)} from the front of the queue. ${frame.queue.length} cell${frame.queue.length === 1 ? ' is' : 's are'} still waiting.`,
  count_mines: frame => `${cellName(frame.cell)} has ${frame.mines} adjacent mine${frame.mines === 1 ? '' : 's'}. That count decides whether it spreads.`,
  number_cell: frame => `Since ${frame.mines} is above zero, ${cellName(frame.cell)} shows ${frame.mines} and does not add neighbours.`,
  blank_cell: frame => `${cellName(frame.cell)} has no adjacent mines, so it becomes B and must spread to its unrevealed neighbours.`,
  add_to_queue: frame => `Neighbour ${cellName(frame.cell)} was still E. Reveal it as B and join the back of the queue.`,
  done: frame => frame.queue.length === 0
    ? 'The queue is empty, so every reachable blank cell has been checked. The reveal is complete.'
    : 'The reveal stops here.',
};

const TITLES = {
  'mine-check': 'Check the clicked cell',
  'start-reveal': 'Start the reveal',
  'next-cell': 'Take the next cell',
  'count-neighbours': 'Count adjacent mines',
  'number-cell': 'Show a number',
  'blank-cell': 'Spread from a blank',
  'queue-neighbour': 'Queue a neighbour',
  finish: 'Finish',
};

// The scene itself: the board, the queue and the count for the frame it is given.
export default function LearningScene({ step }) {
  return <div className="ms-learning">
    <MinesweeperScene step={step} />
  </div>;
}

// One beat per trace frame of the scene's phase. A text-only beat is returned only when the run has no matching frame.
export function getLearningSteps({ scene, run }) {
  const title = TITLES[scene?.id] ?? scene?.title ?? 'Minesweeper';
  const phases = SCENE_PHASES[scene?.id] ?? [];
  const frames = run?.frames?.filter(frame => phases.includes(frame.phase)) ?? [];
  if (frames.length === 0) {
    return [{ title, narration: 'This step does not happen for this board and click, so there is no frame to show.' }];
  }
  return frames.map(frame => ({
    title,
    narration: NARRATION[frame.phase]?.(frame) ?? frame.message ?? title,
    frame,
  }));
}
