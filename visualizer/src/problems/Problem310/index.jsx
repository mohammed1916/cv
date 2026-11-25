import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-height-trees.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinimumHeightTreesScene from './MinimumHeightTreesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '310',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree as JSON: {"n": …, "edges": [[a, b], …]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ n: example.n, edges: example.edges }),
  })),
  complexity: 'Time is O(n) because each node is removed once and each edge is visited a constant number of times. Space is O(n) for the adjacency lists and degrees.',
  question: 'Given a tree with n labelled nodes and its n − 1 edges, return every node that, used as the root, gives the smallest possible height.',
  approaches: [
    { name: 'Leaf peeling', intuition: 'Remove all current leaves layer by layer. The centres of a tree are the last one or two nodes left, and they are exactly the minimum-height roots.', time: 'O(n)', space: 'O(n)' },
    { name: 'BFS from every node', intuition: 'Measure the height from each root and keep the smallest. Correct but slow for large trees.', time: 'O(n²)', space: 'O(n)' },
  ],
}

function MinimumHeightTreesVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <MinimumHeightTreesScene run={run} step={step} />} />
}

export default withProblemStory(MinimumHeightTreesVisualizer, storyGuide);
