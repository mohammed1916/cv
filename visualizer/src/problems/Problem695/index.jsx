import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/max-area-of-island.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaxAreaOfIslandScene from './MaxAreaOfIslandScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '695',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Grid (JSON array of 0/1 rows)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.gridStr })),
  complexity: 'Time is O(m × n) because each cell is visited at most once. Space is O(m × n) for the visited set and the recursion stack.',
  question: 'Given a binary grid where 1 is land and 0 is water, return the largest area of a group of land cells that touch horizontally or vertically. Return 0 when there is no land.',
  approaches: [
    { name: 'Depth-first search from each unvisited land cell', intuition: 'Scan the grid. When an unvisited land cell appears, explore its whole island recursively, counting cells, and keep the largest count.', time: 'O(m × n)', space: 'O(m × n)' },
    { name: 'Breadth-first search per island', intuition: 'Same scan, but explore each island with a queue. Useful when deep recursion is a concern.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

function MaxAreaOfIslandVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <MaxAreaOfIslandScene run={run} step={step} />} />
}

export default withProblemStory(MaxAreaOfIslandVisualizer, storyGuide);
