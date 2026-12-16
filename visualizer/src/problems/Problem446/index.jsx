import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/arithmetic-slices-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ArithmeticSlicesIIScene from './ArithmeticSlicesIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '446',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Array (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  intuition: 'We do this step and repeat it until every endpoint has been paired with every earlier index.',
  complexity: 'Time is O(n^2) pair checks with map lookups. Space is O(n^2) in the worst case for the difference maps.',
  question: 'Count the subsequences of length at least three whose consecutive gaps are all equal. Indices must increase, but the chosen elements need not be adjacent.',
  approaches: [
    { name: 'Difference maps per endpoint', intuition: 'For each endpoint and earlier index, count the subsequences ending at the earlier index with the same difference, then extend them to the endpoint.', time: 'O(n^2)', space: 'O(n^2)' },
  ],
}

function ArithmeticSlicesIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ArithmeticSlicesIIScene run={run} step={step} />} />
}

export default withProblemStory(ArithmeticSlicesIIVisualizer, storyGuide);
