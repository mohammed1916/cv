import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minesweeper.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinesweeperScene from './MinesweeperScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '529',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Board and click (JSON object with board and click)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ board: example.board, click: example.click }) })),
  complexity: 'Time is O(m × n) because each cell is revealed once and checks eight neighbours. Space is O(m × n) for the queue and the board copy.',
  question: 'Given a minesweeper board and a click, reveal the board: a mine becomes X, and an empty cell spreads only through cells with no adjacent mines.',
  approaches: [
    { name: 'Breadth-first reveal', intuition: 'Start from the clicked cell. Count adjacent mines; show a number and stop when it is above zero, or mark it blank and queue every unrevealed empty neighbour when it is zero.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function MinesweeperVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MinesweeperScene run={run} step={step} />} />
}

export default withProblemStory(MinesweeperVisualizer, storyGuide);
