import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/right-side-view.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RightSideScene from './RightSideScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '199',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree (level-order JSON array, null for missing)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  intuition: 'Walk the tree one level at a time. The last node of each level is the one you see from the right, so keep only that one.',
  complexity: 'Time is O(n) for n nodes: each node is queued and dequeued once. Space is O(w) for the widest level w in the queue.',
  question: 'Given the root of a binary tree, return the values of the nodes you can see when looking at the tree from the right side, ordered from top to bottom.',
  approaches: [
    { name: 'Level-order BFS', intuition: 'Process one level at a time. The last node dequeued in each level is the one visible from the right.', time: 'O(n)', space: 'O(w)' },
  ],
}

function RightSideViewVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RightSideScene run={run} step={step} />} />
}

export default withProblemStory(RightSideViewVisualizer, storyGuide);
