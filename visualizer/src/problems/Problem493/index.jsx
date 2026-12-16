import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reverse-pairs.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReversePairsScene from './ReversePairsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '493',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums as a JSON array (visual shows up to 12 values)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n log n): merge sort splits log n levels, and each level counts crossings and merges in linear time. Space is O(n) for the merge buffers.',
  question: 'Count index pairs i < j where nums[i] is more than twice nums[j].',
  approaches: [
    { name: 'Brute force', intuition: 'Compare every pair of positions. Simple, but quadratic.', time: 'O(n²)', space: 'O(1)' },
    { name: 'Merge sort counting', intuition: 'Count crossing pairs between sorted halves with one moving pointer, then merge so the next level has sorted input.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function ReversePairsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReversePairsScene run={run} step={step} />} />
}

export default withProblemStory(ReversePairsVisualizer, storyGuide);
