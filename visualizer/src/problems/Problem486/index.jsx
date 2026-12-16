import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/predict-the-winner.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PredictWinnerScene from './PredictWinnerScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '486',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: 'nums (JSON array of 1 to 20 integers from 0 to 10^7)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n^2) for n <= 20: each interval (i, j) is solved once with two O(1) choices. Space is O(n^2) for the memo table plus O(n) recursion depth.',
  question: 'Two players alternately take a number from either end of a row. Under best play, can Player 1 finish with at least as many points as Player 2?',
  approaches: [
    { name: 'Interval recursion with memo', intuition: 'Let gain(i, j) be the mover\'s score lead on nums[i..j]. Taking an end scores that number, and the opponent then leads by gain on the rest, so the lead is nums[end] - gain(rest). Memoise each interval.', time: 'O(n^2)', space: 'O(n^2)' },
  ],
}

function PredictTheWinnerVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PredictWinnerScene run={run} step={step} />} />
}

export default withProblemStory(PredictTheWinnerVisualizer, storyGuide);
