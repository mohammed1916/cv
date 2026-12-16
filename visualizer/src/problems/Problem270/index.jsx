import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/270.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ClosestBstScene from './ClosestBstScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '270',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: [level-order values with null gaps, target]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(h), where h is the tree height: one root-to-leaf walk. Space is O(1) for the iterative walk. The level-order array is only a teaching layout.',
  intuition: 'Since the tree is ordered, one path from the root is enough. Keep the closest value seen on the way and move toward the side where the target lies.',
  question: 'Given a binary search tree and a target number, return the stored value that is closest to the target.',
  approaches: [
    { name: 'Single guided walk', intuition: 'At each node, keep the closer of the node and the best so far, then step toward the side where the target lies.', time: 'O(h)', space: 'O(1)' },
  ],
}

function ClosestBstVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ClosestBstScene run={run} step={step} />} />
}

export default withProblemStory(ClosestBstVisualizer, storyGuide);
