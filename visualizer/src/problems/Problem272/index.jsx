import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/272.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ClosestKBstScene from './ClosestKBstScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '272',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: [level-order values with null gaps, target, k]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n) for the full in-order walk and the two-pointer pick. Space is O(n) for the sorted list. This version does not implement the O(h + k) follow-up.',
  question: 'Given a binary search tree, a target number and k, return the k stored values closest to the target. The output order is free.',
  approaches: [
    { name: 'In-order list with two pointers', intuition: 'Sorting the tree values makes the closest values a contiguous neighbourhood of the target. Grow it from the split point by taking the closer side.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ClosestKBstVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ClosestKBstScene run={run} step={step} />} />
}

export default withProblemStory(ClosestKBstVisualizer, storyGuide);
