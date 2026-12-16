import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/shortest-distance-from-all-buildings.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ShortestDistancefromAllBuildingsScene from './ShortestDistancefromAllBuildingsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '317',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Input as JSON: { "grid": [[0, 1, 2], ...] }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ grid: example.grid }) })),
  complexity: 'Time is O(k × m × n) for k buildings on an m × n grid, one BFS per building. Space is O(m × n).',
  question: 'Choose an empty cell that every building can walk to, minimising the sum of walking distances.',
  approaches: [
    { name: 'BFS from every building', intuition: 'Walk outward from each building over empty land, adding distances and counting how many buildings reach each cell.', time: 'O(k × m × n)', space: 'O(m × n)' },
  ],
}

function ShortestDistancefromAllBuildingsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ShortestDistancefromAllBuildingsScene run={run} step={step} />} />
}

export default withProblemStory(ShortestDistancefromAllBuildingsVisualizer, storyGuide);
