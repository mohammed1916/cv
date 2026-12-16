import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/jump-game-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import JumpGameIIScene from './JumpGameIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '45',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array of non-negative integers (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) and space is O(1) for an array of length n. The trace view is limited to 40 values.',
  question: 'Each value is the largest step allowed from that index. Find the fewest jumps that take you from the first index to the last, assuming the last index can be reached.',
  approaches: [
    { name: 'Greedy jump layers', intuition: 'Treat each jump as a layer. Scan the current layer while tracking the farthest index the next jump can reach; when the scan reaches the layer end, commit one jump and start the next layer.', time: 'O(n)', space: 'O(1)' },
  ],
}

function JumpGameIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <JumpGameIIScene run={run} step={step} />} />
}

export default withProblemStory(JumpGameIIVisualizer, storyGuide);
