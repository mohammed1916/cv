import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--413.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ArithmeticSlicesScene from './ArithmeticSlicesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '413',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) for n values: one pass that reuses the previous dp entry. Space is O(n) for dp (O(1) if only the previous entry is kept).',
  question: 'Count the contiguous subarrays of length at least three whose consecutive differences are all equal.',
  approaches: [
    { name: 'Run-length dp', intuition: 'When nums[i] continues an arithmetic step, every slice ending at i-1 extends to i and one new shortest slice starts, so dp[i] = dp[i-1] + 1.', time: 'O(n)', space: 'O(n)' },
  ],
};

function ArithmeticSlicesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ArithmeticSlicesScene run={run} step={step} />} />;
}

export default withProblemStory(ArithmeticSlicesVisualizer, storyGuide);
