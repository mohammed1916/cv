import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-increasing-subsequence.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestIncreasingSubsequenceScene from './LongestIncreasingSubsequenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '300',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n^2) for this dp view and space is O(n) for the dp array. A patience-sorting method reaches O(n log n), which this view does not show.',
  question: 'Given an integer array, return the length of its longest strictly increasing subsequence.',
  intuition: 'dp[i] remembers the best length of an increasing run that ends at nums[i]. Each new element looks back at smaller earlier values and reuses their best run.',
  approaches: [
    { name: 'Quadratic dynamic programming', intuition: 'dp[i] is the best length ending at nums[i]. Compare each earlier j and extend when nums[j] < nums[i].', time: 'O(n^2)', space: 'O(n)' },
  ],
}

function LongestIncreasingSubsequenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LongestIncreasingSubsequenceScene run={run} step={step} />} />
}

export default withProblemStory(LongestIncreasingSubsequenceVisualizer, storyGuide);
