import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/random-pick-index.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RandomPickScene from './RandomPickScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// Authored targets for each preset array (chosen here; the presets themselves hold only nums).
const PRESET_TARGETS = [8, 10, 7, 19]

const definition = {
  ...algorithm,
  number: '398',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input JSON: {"nums": [...], "target": value}',
  examples: authoredExamples.map((example, index) => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: PRESET_TARGETS[index] }),
  })),
  complexity: 'Time is O(n) for one scan. Space is O(1) for the count and the kept answer (the visual also lists matches, which is O(k)).',
  intuition: 'We do this step and repeat it until the scan reaches the last index, keeping one random match as we go.',
  question: 'Given an array and a target that occurs in it, return a random index of a matching element so that every matching index is equally likely.',
  approaches: [
    { name: 'Reservoir sampling over matches', intuition: 'Keep a count k of matches seen. The k-th match replaces the answer with probability 1/k, which keeps every match equally likely without storing them.', time: 'O(n) per call', space: 'O(1)' },
  ],
}

function RandomPickVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RandomPickScene run={run} step={step} />} />
}

export default withProblemStory(RandomPickVisualizer, storyGuide);
