import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/259.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ThreeSumSmallerScene from './ThreeSumSmallerScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '259',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON: [nums, target]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n²) after the O(n log n) sort, because each first index runs a linear two-pointer walk. Space is O(n) for the sorted copy. The workspace caps the length for visual frames only.',
  question: 'Given an integer array and a target, count the index triles i < j < k whose values sum to strictly less than the target. Equal values at different indices count separately.',
  approaches: [
    { name: 'Sort and two pointers', intuition: 'Sort, fix the first value, then move two pointers inward. A sum below the target means every index between left and right also works, so count that whole block in one step.', time: 'O(n²)', space: 'O(n)' },
  ],
}

function ThreeSumSmallerVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ThreeSumSmallerScene run={run} step={step} />} />
}

export default withProblemStory(ThreeSumSmallerVisualizer, storyGuide);
