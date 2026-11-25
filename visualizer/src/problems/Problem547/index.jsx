import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--547.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import NumberOfProvincesScene from './NumberOfProvincesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '547',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Adjacency matrix as JSON (trace up to ${VISUAL_LIMIT} cities)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.isConnected) })),
  complexity: 'Time is O(n^2 α(n)) with union-find and path compression. Space is O(n) for the parent array.',
  question: 'Given a symmetric adjacency matrix of cities, count the groups of cities that are connected through direct or indirect links.',
  approaches: [
    { name: 'Union-find', intuition: 'Each city starts as its own group. Every direct link merges two groups, and the number of roots left at the end is the answer.', time: 'O(n^2 α(n))', space: 'O(n)' },
  ],
}

function NumberOfProvincesVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <NumberOfProvincesScene run={run} step={step} />} />
}

export default withProblemStory(NumberOfProvincesVisualizer, storyGuide);
