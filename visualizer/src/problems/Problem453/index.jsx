import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-moves-to-equal-array-elements.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MinimumMovesScene from './MinimumMovesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '453',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integers, comma-separated (up to 12 in this visual)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.nums.join(',') })),
  complexity: 'Time is O(n) after finding the minimum. Space is O(1) beyond the input.',
  question: 'Given an integer array, find the fewest moves that make every element equal. In one move, increase all but one element by 1.',
  approaches: [
    { name: 'Lower everything to the minimum', intuition: 'Raising all but one element is the same as lowering the left-out element relative to the rest. Each element must come down to the smallest value, so the moves are the sum of the gaps above it.', time: 'O(n)', space: 'O(1)' },
  ],
}

function MinimumMovesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MinimumMovesScene run={run} step={step} />} />
}

export default withProblemStory(MinimumMovesVisualizer, storyGuide);
