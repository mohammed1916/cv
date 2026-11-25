import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-path-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinimumPathSumScene from './MinimumPathSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '64',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with grid (non-negative costs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ grid: example.grid }) })),
  complexity: 'Time is O(m × n) for one pass over the grid. Space is O(m × n) for the table (it can be reduced to one row).',
  question: 'Given a grid of non-negative costs, find the smallest total cost of a route from the top-left cell to the bottom-right cell that moves only right or down.',
  approaches: [
    { name: 'Cheapest-predecessor table', intuition: 'The cheapest route into a cell comes through the cheaper of the cell above and the cell to its left. Store that total in place and fill row by row.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function MinimumPathSumVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <MinimumPathSumScene run={run} step={step} />} />
}

export default withProblemStory(MinimumPathSumVisualizer, storyGuide);
