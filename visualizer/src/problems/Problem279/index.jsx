import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/perfect-squares.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PerfectSquaresScene from './PerfectSquaresScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '279',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (whole number from 1 to 100 on this page)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n√n) for the table. Space is O(n).',
  question: 'Given n, find the fewest perfect squares (1, 4, 9, 16, ...) whose sum is n.',
  intuition: 'Every answer is one square plus the answer for what remains. Build the answers for 0, 1, 2, ... up to n, so each remainder is already known.',
  approaches: [
    { name: 'Bottom-up dynamic programming', intuition: 'dp[i] equals one plus the best dp[i − sq²] over every square sq² ≤ i; fill dp from 0 up to n.', time: 'O(n√n)', space: 'O(n)' },
  ],
}

function PerfectSquaresVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PerfectSquaresScene run={run} step={step} />} />
}

export default withProblemStory(PerfectSquaresVisualizer, storyGuide);
