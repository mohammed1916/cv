import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--362.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem362Scene from './Problem362Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '362',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON: {"hits": [...], "timestamp": n, "windowSize": n} (the window is a visual parameter; the official design uses 300)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ hits: example.hits, timestamp: example.timestamp, windowSize: example.windowSize }),
  })),
  complexity: 'Each hit is appended and removed at most once, so a getHits call costs amortised O(1) and the queue holds O(n) timestamps.',
  question: 'Design a counter that records request timestamps and reports how many fell inside the last window of seconds before a query.',
  approaches: [
    { name: 'Timestamp queue with eviction', intuition: 'Keep hits in arrival order. Before counting, pop expired hits from the front, because the queue is sorted by time.', time: 'Amortised O(1) per call', space: 'O(n)' },
  ],
}

function Problem362Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem362Scene run={run} step={step} />} />
}

export default withProblemStory(Problem362Visualizer, storyGuide);
