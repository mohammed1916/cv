import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/continuous-subarray-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ContinuousSubarraySumScene from './ContinuousSubarraySumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '523',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with nums and k, e.g. {"nums":[4,8,3],"k":9}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  complexity: 'Time is O(n) with a hash map of remainders. Space is O(min(n, k)) for the remainders stored.',
  question: 'Given numbers and k, decide whether some contiguous subarray of length at least 2 has a sum that is a multiple of k.',
  approaches: [
    { name: 'Prefix remainders with first index', intuition: 'Two prefix sums with the same remainder mod k enclose a subarray whose sum is divisible by k. Store only the first index of each remainder and accept a match when the gap is at least 2.', time: 'O(n)', space: 'O(min(n, k))' },
  ],
}

function ContinuousSubarraySumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ContinuousSubarraySumScene run={run} step={step} />} />
}

export default withProblemStory(ContinuousSubarraySumVisualizer, storyGuide);
