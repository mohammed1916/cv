import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/intersection-of-two-arrays-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IntersectionOfTwoArraysIIScene from './IntersectionOfTwoArraysIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '350',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'nums1 | nums2 (comma-separated whole numbers)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${example.nums1.join(',')} | ${example.nums2.join(',')}`,
  })),
  complexity: 'Time is O(m + n) using the count map, where m and n are the list lengths. Space is O(m) for the map (values are 0..1000 officially, so the map is at most 1001 keys).',
  question: 'Return the values shared by two lists, keeping each value as many times as both lists contain it.',
  approaches: [
    { name: 'Count map and consume', intuition: 'Count nums1 by value, then keep each nums2 value while its count is still positive, decrementing as you go.', time: 'O(m + n)', space: 'O(m)' },
  ],
}

function IntersectionOfTwoArraysIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IntersectionOfTwoArraysIIScene run={run} step={step} />} />
}

export default withProblemStory(IntersectionOfTwoArraysIIVisualizer, storyGuide);
