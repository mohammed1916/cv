import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import authoredExamples from '../../config/examples/merge-ksorted-lists.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MergeKSortedListsScene from './MergeKSortedListsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '23',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sorted lists, as a JSON array of arrays',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.lists) })),
  complexity: 'Time is O(N log k) for N total nodes and k lists: each node is pushed and popped once, and the heap holds at most k entries. Extra space is O(k) for the heap.',
  question: 'Given k sorted linked lists, merge them into one sorted linked list and return its head.',
  approaches: [
    { name: 'Min-heap over list heads', intuition: 'Keep the current head of each list in a min-heap. Pop the smallest, append it, and push the next node from that list.', time: 'O(N log k)', space: 'O(k)' },
    { name: 'Merge lists pairwise', intuition: 'Merge two lists at a time, as in merge sort, until one remains. Same bound, but it rewrites the output several times.', time: 'O(N log k)', space: 'O(1) extra with relinking' },
  ],
};

function MergeKSortedListsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MergeKSortedListsScene run={run} step={step} />} />;
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><MergeKSortedListsVisualizer /></StoryGuideContext.Provider>
}
