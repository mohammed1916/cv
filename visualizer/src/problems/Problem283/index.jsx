import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/move-zeroes.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MoveZeroesScene from './MoveZeroesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '283',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums as a JSON array of integers',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) with one scan. Space is O(1) because the array is changed in place.',
  question: 'Rearrange an integer array in place so every zero moves to the end while the non-zero values keep their order. Do not make a copy of the array.',
  approaches: [
    { name: 'Write pointer with swaps', intuition: 'Keep k as the next free slot for a non-zero value. Each non-zero value is swapped forward to k, so zeroes drift to the tail.', time: 'O(n)', space: 'O(1)' },
  ],
}

function MoveZeroesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MoveZeroesScene run={run} step={step} />} />
}

export default withProblemStory(MoveZeroesVisualizer, storyGuide);
