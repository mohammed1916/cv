import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/wiggle-sort-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WiggleSortIIScene from './WiggleSortIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '324',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: { "nums": [integers] }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums }) })),
  complexity: 'Time is O(n log n) for the sort; the interleave is O(n). Space is O(n) for the sorted copy and the two halves.',
  question: 'Rearrange an integer array so that the values follow the strict pattern: less than, greater than, less than, and so on across neighbouring positions.',
  approaches: [
    { name: 'Sort, split, and interleave reversed halves', intuition: 'Sort a copy. Put the smaller half in reverse at even positions and the larger half in reverse at odd positions. Equal values end up on opposite sides of each pair, so the inequalities stay strict.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function WiggleSortIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WiggleSortIIScene run={run} step={step} />} />
}

export default withProblemStory(WiggleSortIIVisualizer, storyGuide);
