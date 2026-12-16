import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/number-of-islands.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IslandGridScene from './IslandGridScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '200',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Grid (one row per line, 0 = water, 1 = land)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.gridStr })),
  complexity: 'Time is O(m x n): each cell is scanned once and each land cell is queued once. Space is O(m x n) for the visited set and the queue.',
  question: 'Given a grid of 0s (water) and 1s (land), count the islands, where an island is a group of land cells joined horizontally or vertically.',
  approaches: [
    { name: 'BFS flood fill', intuition: 'Scan the grid. Each unvisited land cell starts a new island: flood its neighbours with a queue, then count it.', time: 'O(m x n)', space: 'O(m x n)' },
  ],
}

function NumberOfIslandsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IslandGridScene run={run} step={step} />} />
}

export default withProblemStory(NumberOfIslandsVisualizer, storyGuide);
