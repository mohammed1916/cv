import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rotate-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RotateArrayScene from './RotateArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '189',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with nums and k',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  complexity: 'Time O(n) because each item is swapped at most once per reversal. Space O(1), since the rotation is in place.',
  question: 'Rotate an integer array to the right by k steps, changing the array in place.',
  intuition: 'Reversing the whole array brings the tail to the front, but backwards. Reversing each of the two blocks again fixes their order.',
  approaches: [
    { name: 'Three reversals', intuition: 'Reverse everything, then reverse the first k and the remaining n - k items. Reducing k modulo n first removes full laps.', time: 'O(n)', space: 'O(1)' },
    { name: 'Direct placement with a copy', intuition: 'Write each item to (i + k) mod n in a second array, then copy it back.', time: 'O(n)', space: 'O(n)' },
  ],
}

function RotateArrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RotateArrayScene run={run} step={step} />} />
}

export default withProblemStory(RotateArrayVisualizer, storyGuide);
