import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--419.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BattleshipsScene from './BattleshipsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '419',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Board (JSON array of rows, "X" ship or "." water)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.board) })),
  complexity: 'Time is O(m × n) for an m by n board, one pass. Space is O(1) beyond the input, because only the cell above and the cell to the left are checked.',
  question: 'Count the battleships on a board where each ship is a straight horizontal or vertical run of X cells and no two ships touch.',
  approaches: [
    { name: 'First-cell rule', intuition: 'Count an X only when the cell above and the cell to its left are not X. Each ship has exactly one such top-left cell.', time: 'O(m × n)', space: 'O(1)' },
    { name: 'Flood fill', intuition: 'Traverse each connected group of X cells once and count the groups. Same answer on valid boards, but it needs a visited marker.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function BattleshipsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BattleshipsScene run={run} step={step} />} />
}

export default withProblemStory(BattleshipsVisualizer, storyGuide);
