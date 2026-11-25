import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/redundant-connection.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RedundantConnectionScene from './RedundantConnectionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '684',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Edges (JSON array of [a, b] pairs)',
  // Official constraints list each edge as a < b; an undirected preset written as [b, a] is re-oriented, not changed.
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.edges.map(([a, b]) => (a < b ? [a, b] : [b, a]))) })),
  complexity: 'Time is O(n α(n)) with union by rank, where α is the inverse Ackermann function, and space is O(n) for the parent and rank arrays.',
  question: 'A tree on n nodes labelled 1 to n gained one extra edge. Return an edge whose removal leaves a tree; if several qualify, return the one that occurs last in the input.',
  approaches: [
    { name: 'Union-Find in input order', intuition: 'Add edges one by one. The first edge whose endpoints already share a root closes the only cycle, so it is the answer.', time: 'O(n α(n))', space: 'O(n)' },
    { name: 'Remove and check', intuition: 'Try removing each edge from the last to the first and check whether the rest is connected. Correct but slower.', time: 'O(n²)', space: 'O(n)' },
  ],
}

function RedundantConnectionVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <RedundantConnectionScene run={run} step={step} />} />
}

export default withProblemStory(RedundantConnectionVisualizer, storyGuide);
