import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/connected-components-undirected.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, MAX_VISUAL_NODES } from './algorithm';
import ConnectedComponentsScene from './ConnectedComponentsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '323',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `JSON: { "n": node count, "edges": [[u, v], ...] } (n ≤ ${MAX_VISUAL_NODES} for the visual)`,
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ n: example.n, edges: example.edges }),
  })),
  complexity: 'Time is O(n + m) for n nodes and m edges: each node is expanded once and each adjacency entry is scanned once. Space is O(n + m) for the graph and the visited set.',
  question: 'Given n nodes numbered 0 to n − 1 and a list of undirected edges, count the connected components. Isolated nodes count as their own component.',
  approaches: [
    { name: 'Depth-first search from each unvisited node', intuition: 'Start a search at each node that has not been reached. Every search pass marks one whole component, so the number of passes is the answer.', time: 'O(n + m)', space: 'O(n + m)' },
  ],
}

function ConnectedComponentsVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <ConnectedComponentsScene run={run} step={step} />} />
}

export default withProblemStory(ConnectedComponentsVisualizer, storyGuide);
