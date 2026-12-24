import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/intersection-two-linked-lists.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IntersectionScene from './IntersectionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '160',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with a, b and tail (lists of values 0 to 99)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ a: example.listA, b: example.listB, tail: example.shared }),
  })),
  complexity: 'Time is O(m + n): each pointer walks at most both lists once. Space is O(1): two pointers and two counters.',
  question: 'Two singly linked lists may join at one node and share everything after it. Return the first shared node by identity, or null if the lists do not share one.',
  approaches: [
    { name: 'Two pointers that switch lists', intuition: 'Walk both lists, and when a pointer reaches the end, continue from the other list head. Both pointers then travel the same total distance, so they meet at the shared node, or at null if there is none.', time: 'O(m + n)', space: 'O(1)' },
  ],
}

function IntersectionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IntersectionScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><IntersectionVisualizer /></StoryGuideContext.Provider>
}
