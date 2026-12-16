import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/280.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WiggleSortScene from './WiggleSortScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '280',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array (JSON, integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n): one pass with one comparison and at most one swap per index. Space is O(1) extra, since the array is rearranged in place.',
  question: 'Rearrange an integer array so that nums[0] ≤ nums[1] ≥ nums[2] ≤ nums[3] … and every adjacent pair alternates in this way.',
  approaches: [
    { name: 'Single pass with local swaps', intuition: 'Each index has a required relation to its left neighbour. If the pair breaks it, swapping the two values fixes that pair without breaking the pair before it.', time: 'O(n)', space: 'O(1)' },
  ],
}

function WiggleSortVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WiggleSortScene run={run} step={step} />} />
}

export default withProblemStory(WiggleSortVisualizer, storyGuide);
