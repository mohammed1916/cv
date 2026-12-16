import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/281.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ZigzagIteratorScene from './ZigzagIteratorScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '281',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two vectors (JSON, integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(1) amortised per next() and hasNext(), because each entry is queued and dequeued once. Space is O(k) for k vectors, since the queue holds one entry per non-empty vector.',
  intuition: 'We do this step and repeat it until the queue is empty. Each step takes the front vector, returns its value, and sends that vector to the back of the queue if it has more values.',
  question: 'Design an iterator over two integer vectors that returns their values alternately, skipping a vector once it is used up.',
  approaches: [
    { name: 'Queue of cursors', intuition: 'Keep one entry per non-empty vector. next() takes the front entry, returns its value, and pushes the entry back if it has more values.', time: 'O(1) amortised per call', space: 'O(k)' },
  ],
}

function ZigzagIteratorVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ZigzagIteratorScene run={run} step={step} />} />
}

export default withProblemStory(ZigzagIteratorVisualizer, storyGuide);
