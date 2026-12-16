import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/design-tic-tac-toe.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TicTacToeScene from './TicTacToeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '348',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'JSON: {"n": board size, "moves": [[row, col, player], ...]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ n: example.n, moves: example.moves }),
  })),
  complexity: 'Each move is O(1): update one row count, one column count, and at most one diagonal count. Space is O(n) for the counts.',
  question: 'Design a tic-tac-toe game on an n x n board. After each move, report whether that move completed a row, column or diagonal for its player.',
  approaches: [
    { name: 'Signed line counters', intuition: 'Give player 1 +1 and player 2 -1. A line is won when its count reaches +n or -n. Only the row, column and diagonals of the played cell change.', time: 'O(1) per move', space: 'O(n)' },
  ],
}

function DesignTicTacToeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TicTacToeScene run={run} step={step} />} />
}

export default withProblemStory(DesignTicTacToeVisualizer, storyGuide);
