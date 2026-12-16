import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-search.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BinarySearchScene from './BinarySearchScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '704',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input (JSON object with sorted nums and target)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, target: example.target }) })),
  complexity: 'Time is O(log n) because the search interval halves each iteration. Space is O(1).',
  question: 'Given a strictly increasing integer array nums and an integer target, return the index of target, or -1 when it is absent. The algorithm must run in O(log n) time.',
  approaches: [
    { name: 'Binary search on the interval', intuition: 'Compare the midpoint with the target and discard the half that cannot contain it.', time: 'O(log n)', space: 'O(1)' },
    { name: 'Linear scan', intuition: 'Check every index in turn. Correct, but it does not meet the O(log n) requirement.', time: 'O(n)', space: 'O(1)' },
  ],
}

function BinarySearchVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BinarySearchScene run={run} step={step} />} />
}

export default withProblemStory(BinarySearchVisualizer, storyGuide);
