import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sort-transformed-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SortTransformedScene from './Problem360Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '360',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON {"nums": sorted integers, "a", "b", "c"}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, a: example.a, b: example.b, c: example.c }) })),
  complexity: 'Time is O(n) with two pointers. Space is O(n) for the output.',
  question: 'Apply f(x) = a·x² + b·x + c to every value of a sorted array and return the transformed values sorted.',
  approaches: [
    { name: 'Two pointers from the extremes', intuition: 'The parabola is extreme at the ends of the sorted array, so fill the output from the outside in: from the back when a ≥ 0, from the front when a < 0.', time: 'O(n)', space: 'O(n)' },
  ],
}

function SortTransformedArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SortTransformedScene run={run} step={step} />} />
}

export default withProblemStory(SortTransformedArrayVisualizer, storyGuide);
