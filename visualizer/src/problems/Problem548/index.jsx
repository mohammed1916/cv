import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/split-array-with-equal-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import SplitArrayEqualSumScene from './SplitArrayEqualSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  intuition: 'We do this step and repeat it for each middle cut until we find a right cut whose parts are all equal, or run out of cuts.',
  number: '548',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: `Array as JSON (trace up to ${VISUAL_LIMIT} values)`,
  examples: authoredExamples.map(example => ({ label: example.label, input: example.nums })),
  complexity: 'Time is O(n^2) with prefix sums and a set per middle cut. Space is O(n) for the prefix sums and the set.',
  question: 'Decide whether three cut positions can split the array into four nonempty parts with equal sums, where the values at the cuts belong to no part.',
  approaches: [
    { name: 'Prefix sums with a remembered set', intuition: 'Fix the middle cut, remember the left sums that match the middle part, then look for a right cut whose third part is one of those remembered sums.', time: 'O(n^2)', space: 'O(n)' },
  ],
}

function SplitArrayEqualSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SplitArrayEqualSumScene run={run} step={step} />} />
}

export default withProblemStory(SplitArrayEqualSumVisualizer, storyGuide);
