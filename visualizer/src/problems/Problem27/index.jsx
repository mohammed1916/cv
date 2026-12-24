import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/remove-element.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RemoveElementScene from './RemoveElementScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '27',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with "nums" and "val"',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, val: example.val }) })),
  complexity: 'Time is O(n): one scan with one write per kept value. Space is O(1), because the array is changed in place.',
  question: 'Given an array and a value, move every element that differs from the value to the front, in its original order, in place. Return how many elements were kept.',
  approaches: [
    { name: 'Two indices (scan and write slot)', intuition: 'Scan every index. Copy each kept value to the write slot and advance it, so kept values stay in order without any shifting.', time: 'O(n)', space: 'O(1)' },
  ],
}

function RemoveElementVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RemoveElementScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><RemoveElementVisualizer /></StoryGuideContext.Provider>
}
