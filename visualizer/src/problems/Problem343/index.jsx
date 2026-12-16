import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/integer-break.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IntegerBreakScene from './IntegerBreakScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '343',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integer n (2 to 58)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n^2) for the nested loops over splits. Space is O(n) for the dp table.',
  question: 'Given an integer n, split it into at least two positive integers so that their product is as large as possible, and return that product.',
  approaches: [
    { name: 'Bottom-up dynamic programming', intuition: 'Build dp[i] from smaller answers by trying every split i = j + (i - j) and letting each side stay whole or use its own best value.', time: 'O(n^2)', space: 'O(n)' },
  ],
};

function IntegerBreakVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IntegerBreakScene run={run} step={step} />} />;
}

export default withProblemStory(IntegerBreakVisualizer, storyGuide);
