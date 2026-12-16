import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-size-subarray-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem209Scene from './Problem209Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '209',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'target, [numbers] (positive integers, at most 40 numbers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.target}, [${example.nums.join(', ')}]` })),
  complexity: 'Time is O(n): each index enters and leaves the window at most once. Space is O(1) beyond the input.',
  question: 'Given a target and positive integers, find the length of the shortest contiguous run whose sum is at least target, or 0 if no run reaches it.',
  approaches: [
    { name: 'Sliding window', intuition: 'Grow the window on the right; while its sum reaches target, record its length and shrink from the left.', time: 'O(n)', space: 'O(1)' },
  ],
}

function Problem209Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem209Scene run={run} step={step} />} />
}

export default withProblemStory(Problem209Visualizer, storyGuide);
