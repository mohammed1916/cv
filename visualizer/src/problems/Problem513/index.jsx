import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-bottom-left-tree-value.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BottomLeftTreeScene from './BottomLeftTreeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '513',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree in level order (JSON array, null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.arr) })),
  intuition: 'We take the first node of each level and repeat until the queue is empty; the last level’s first node is the answer.',
  complexity: 'Time is O(n) because each node is queued and dequeued once. Space is O(w) for the widest level of the queue.',
  question: 'Given a binary tree, return the value of the node that is furthest down and furthest left.',
  approaches: [
    { name: 'Level-order traversal', intuition: 'Process one level at a time; the first node dequeued on each level is its leftmost node, and the last level’s first node is the answer.', time: 'O(n)', space: 'O(w)' },
    { name: 'Depth-first search', intuition: 'Visit left before right and record the first node reached at a new maximum depth.', time: 'O(n)', space: 'O(h)' },
  ],
}

function FindBottomLeftTreeValueVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BottomLeftTreeScene run={run} step={step} />} />
}

export default withProblemStory(FindBottomLeftTreeValueVisualizer, storyGuide);
