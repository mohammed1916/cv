import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--63.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UniquePathsIIScene from './UniquePathsIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '63',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with obstacleGrid (0 open, 1 blocked)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ obstacleGrid: example.obstacleGrid }) })),
  complexity: 'Time is O(m × n) for one pass over the grid. Space is O(m × n) for the table (it can be reduced to one row).',
  question: 'Count the right-and-down routes from the top-left cell to the bottom-right cell of a grid where some cells are blocked. Blocked cells cannot be entered.',
  approaches: [
    { name: 'Table with blocked zeros', intuition: 'Keep the route-count table from the open-grid version, but force each blocked cell to 0 so that routes through it contribute nothing.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function UniquePathsIIVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <UniquePathsIIScene run={run} step={step} />} />
}

export default withProblemStory(UniquePathsIIVisualizer, storyGuide);
