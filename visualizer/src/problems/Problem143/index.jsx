import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reorder-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReorderListScene from './ReorderListScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '143',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Values (JSON list, visual limit 20 values from -99 to 99)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  complexity: 'Time is O(n): one pass with slow and fast pointers, one reversal and one weave. Space is O(n) for the reversed half and the output (an in-place pointer version uses O(1) extra space).',
  question: 'Given a singly linked list L0 → L1 → … → Ln-1, rearrange it in place to L0 → Ln-1 → L1 → Ln-2 → …, keeping every node value. This view shows the same rearrangement on a list of values.',
  approaches: [
    { name: 'Find middle, reverse, weave', intuition: 'Find where the first half ends with slow and fast pointers, reverse the second half, then take one value from each half in turn.', time: 'O(n)', space: 'O(n) here, O(1) in place on a linked list' },
  ],
}

function ReorderListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReorderListScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><ReorderListVisualizer /></StoryGuideContext.Provider>
}
