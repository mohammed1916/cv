import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/nary-tree-level-order.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LevelOrderScene from './LevelOrderScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '429',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Level-order encoding as a JSON array',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.root) })),
  complexity: 'Time is O(n) because each node is queued and dequeued once. Space is O(w) for the widest level w, plus the output.',
  question: 'Given an N-ary tree, return the values grouped by depth, from the root downward, with each depth in left-to-right order.',
  approaches: [
    { name: 'Breadth-first search by layers', intuition: 'Process the queue one full layer at a time. Each pass collects one depth, then queues the children for the next pass.', time: 'O(n)', space: 'O(w)' },
  ],
}

function LevelOrderVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LevelOrderScene run={run} step={step} />} />
}

export default withProblemStory(LevelOrderVisualizer, storyGuide);
