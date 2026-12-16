import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/moving-average-data-stream.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MovingAverageScene from './MovingAverageScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '346',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'JSON: {"size": n, "stream": [values]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ size: example.size, stream: example.stream }),
  })),
  complexity: 'Each call is O(1) amortised: one append, at most one removal from the front, and one division. Space is O(size) for the window.',
  question: 'Design a class that receives a stream of numbers and, on each call, returns the average of the last `size` values seen so far.',
  approaches: [
    { name: 'Queue with a running sum', intuition: 'Keep the window in a queue and a running total. Add each new value, evict the oldest when the queue is too long, then divide by the queue length.', time: 'O(1) per call', space: 'O(size)' },
  ],
}

function MovingAverageVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MovingAverageScene run={run} step={step} />} />
}

export default withProblemStory(MovingAverageVisualizer, storyGuide);
