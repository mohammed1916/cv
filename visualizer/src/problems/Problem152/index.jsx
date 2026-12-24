import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/max-product-subarray.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaxProductSubarrayScene from './MaxProductSubarrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '152',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: 'Integers as a JSON array (-10 to 10)',
  // The authored "Singleton" preset holds -13, outside the official -10..10 range, so it is left out of the examples.
  examples: authoredExamples
    .map(example => ({ label: example.label, input: JSON.stringify(example.nums) }))
    .filter(example => { try { parseInput(example.input); return true } catch { return false } }),
  complexity: 'Time is O(n) with one pass. Space is O(1) because only the running maximum, minimum and answer are kept.',
  question: 'Given an array of integers, find the contiguous subarray whose product is largest and return that product.',
  intuition: 'We do this step and repeat it until every value has been used. Each step keeps the largest and the smallest product that ends at the current value.',
  approaches: [
    { name: 'Track max and min together', intuition: 'A negative value can turn the smallest product so far into the largest, so keep both at every index.', time: 'O(n)', space: 'O(1)' },
  ],
}

function MaxProductSubarrayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaxProductSubarrayScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><MaxProductSubarrayVisualizer /></StoryGuideContext.Provider>
}
