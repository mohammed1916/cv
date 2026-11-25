import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--743.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NetworkDelayTimeScene from './NetworkDelayTimeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '743',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with n, k and times',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ n: example.n, k: example.k, times: example.times }),
  })),
  complexity: 'Time is O((V + E) log V) with a binary heap, where V is the number of nodes and E the number of edges. Space is O(V + E).',
  question: 'Given a directed weighted network with a start node, find the time for a signal to reach every node: the largest shortest-path time, or -1 if some node is unreachable.',
  approaches: [
    { name: 'Dijkstra with a min-heap', intuition: 'Always settle the unsettled node with the smallest known distance, then relax its outgoing edges. Stale heap entries are skipped.', time: 'O((V + E) log V)', space: 'O(V + E)' },
  ],
}

function NetworkDelayTimeVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <NetworkDelayTimeScene run={run} step={step} />} />
}

export default withProblemStory(NetworkDelayTimeVisualizer, storyGuide);
