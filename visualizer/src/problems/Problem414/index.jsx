import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--414.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ThirdMaxScene from './ThirdMaxScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '414',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): one pass that keeps three slots. Space is O(1) beyond the input.',
  question: 'Return the third largest distinct value in an integer array, or the largest value when there are fewer than three distinct values.',
  approaches: [
    { name: 'Track three ranks in one pass', intuition: 'Keep the top three distinct values seen so far. Skip any value already in those slots, and shift the slots down when a value beats one of them.', time: 'O(n)', space: 'O(1)' },
    { name: 'Sort the distinct values', intuition: 'Deduplicate, sort descending, and read the third entry when it exists.', time: 'O(n log n)', space: 'O(n)' },
  ],
};

function ThirdMaxVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ThirdMaxScene run={run} step={step} />} />;
}

export default withProblemStory(ThirdMaxVisualizer, storyGuide);
