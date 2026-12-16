import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/target-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TargetSumScene from './TargetSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '494',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums and target (visual shows up to 10 numbers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, target: example.target }) })),
  complexity: 'Time is O(2^n) for plain backtracking over sign choices (n ≤ 20 official). Space is O(n) for the recursion stack. A memoised sum table brings the cost down to O(n × sum) when sums are bounded.',
  question: 'Assign a + or - sign to every number so that the signed sum equals the target. Count the assignments.',
  approaches: [
    { name: 'Backtracking over signs', intuition: 'Branch on + and - for each number, and count the leaves whose total equals the target.', time: 'O(2^n)', space: 'O(n)' },
    { name: 'Subset-sum transform', intuition: 'Choose the numbers that get + to reach (sum + target) / 2, which turns the count into a subset-count problem.', time: 'O(n × sum)', space: 'O(sum)' },
  ],
}

function TargetSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TargetSumScene run={run} step={step} />} />
}

export default withProblemStory(TargetSumVisualizer, storyGuide);
