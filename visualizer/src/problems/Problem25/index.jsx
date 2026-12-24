import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/reverse-kgroup.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReverseKGroupScene from './ReverseKGroupScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '25',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Object with "list" (values) and "k"',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ list: example.list, k: example.k }) })),
  complexity: 'Time is O(n): every node is walked a constant number of times while its group is found and reversed. Space is O(1) beyond the dummy node and pointers.',
  question: 'Given a linked list and a group size k, reverse the nodes in each complete group of k by relinking. A final group with fewer than k nodes stays as it is, and the new head is returned.',
  approaches: [
    { name: 'Group-by-group relinking', intuition: 'Find the k-th node ahead of groupPrev. If it exists, reverse the group between them, splice it in, and move groupPrev to the old group head, which is now its tail.', time: 'O(n)', space: 'O(1)' },
  ],
}

function ReverseKGroupVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReverseKGroupScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><ReverseKGroupVisualizer /></StoryGuideContext.Provider>
}
