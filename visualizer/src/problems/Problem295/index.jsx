import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-median-data-stream.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindMedianScene from './FindMedianScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '295',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Stream of integers (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Each addNum does O(log n) heap work and findMedian is O(1). Space is O(n) for the two heaps.',
  question: 'Keep a running median over a stream: after each number is added, report the median of all numbers seen so far.',
  approaches: [
    { name: 'Two heaps', intuition: 'Keep the lower half in a max-heap and the upper half in a min-heap. Their tops are the middle values, and sizes differ by at most one.', time: 'O(log n) per add, O(1) per median', space: 'O(n)' },
  ],
}

function FindMedianVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindMedianScene run={run} step={step} />} />
}

export default withProblemStory(FindMedianVisualizer, storyGuide);
