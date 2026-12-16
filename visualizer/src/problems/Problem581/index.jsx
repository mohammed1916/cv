import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/shortest-unsorted.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ShortestUnsortedScene from './ShortestUnsortedScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '581',
  intuition: 'We do this step for each index in two passes and repeat until the boundaries are known, then return the span length.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integer array (JSON, 1 to 10000 items)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) with two linear passes. Space is O(1) beyond the input.',
  question: 'Find the length of the shortest contiguous span that, once sorted alone, leaves the whole array in non-decreasing order.',
  approaches: [
    { name: 'Two boundary scans', intuition: 'A left-to-right pass with a running maximum finds the right end, and a right-to-left pass with a running minimum finds the left end.', time: 'O(n)', space: 'O(1)' },
    { name: 'Sort and compare', intuition: 'Sort a copy and take the span between the first and last mismatched positions.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function ShortestUnsortedVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ShortestUnsortedScene run={run} step={step} />} />
}

export default withProblemStory(ShortestUnsortedVisualizer, storyGuide);
