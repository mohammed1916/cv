import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/count-of-smaller-after-self.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountofSmallerNumbersAfterSelfScene from './CountofSmallerNumbersAfterSelfScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '315',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Input as JSON: { "nums": [numbers] }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums }) })),
  complexity: 'Time is O(n log n) and space is O(n): each value is inserted and queried in a Fenwick tree over the compressed ranks.',
  question: 'For every position, count how many later values are strictly smaller than the value there.',
  approaches: [
    { name: 'Fenwick tree over compressed ranks', intuition: 'Scan right to left. Each value is queried for the count of smaller ranks already inserted, then inserted itself.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function CountofSmallerNumbersAfterSelfVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountofSmallerNumbersAfterSelfScene run={run} step={step} />} />
}

export default withProblemStory(CountofSmallerNumbersAfterSelfVisualizer, storyGuide);
