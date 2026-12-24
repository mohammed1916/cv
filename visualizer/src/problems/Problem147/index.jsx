import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/insertion-sort-list.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import InsertionSortListScene from './InsertionSortListScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '147',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'List values (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.head) })),
  complexity: 'Time is O(n^2) in the worst case, because each node may walk the sorted prefix. Space is O(1) beyond the list itself, since nodes are relinked in place.',
  question: 'Sort a singly linked list with insertion sort, relinking the existing nodes and returning the new head.',
  approaches: [
    { name: 'Insertion with a dummy head', intuition: 'Keep a sorted prefix. Take the next node, find the last sorted node that is not larger than it by walking from a dummy head, and splice it in.', time: 'O(n^2)', space: 'O(1)' },
  ],
}

function InsertionSortListVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <InsertionSortListScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><InsertionSortListVisualizer /></StoryGuideContext.Provider>
}
