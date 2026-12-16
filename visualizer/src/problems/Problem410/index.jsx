import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--410.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SplitBoundScene from './SplitBoundScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '410',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Values on line 1, k on line 2',
  // The authored presets use the name m for the number of parts; the official name is k.
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.nums.join(', ')}\n${example.m}` })),
  complexity: 'Time is O(n × log(sum of values)) for n values: each feasibility check is one linear scan, and the search halves the range each time. Space is O(1) for the algorithm itself.',
  question: 'Split an array into k non-empty contiguous parts so that the largest part sum is as small as possible, and return that minimum largest sum.',
  approaches: [
    { name: 'Binary search with greedy check', intuition: 'Guess a bound between the largest value and the total sum. Greedily fill parts up to the bound, and count them. If at most k parts are needed, the bound works, so search lower; otherwise search higher.', time: 'O(n × log(sum))', space: 'O(1)' },
  ],
}

function SplitArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SplitBoundScene run={run} step={step} />} />
}

export default withProblemStory(SplitArrayVisualizer, storyGuide);
