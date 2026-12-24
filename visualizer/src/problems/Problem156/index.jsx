import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/binary-tree-upside-down.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import BinaryTreeUpsideDownScene from './BinaryTreeUpsideDownScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '156',
  parse: parseInput,
  build: values => assertWorkspaceRun(algorithm, buildTrace(values)),
  inputLabel: 'Tree in level order as a JSON array (null for a missing child)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n) because each node is turned once. Extra space is O(1) for the pointers.',
  question: 'Turn a binary tree upside down so that the original left child becomes the root, and return the new root.',
  approaches: [
    { name: 'Iterative pointer rotation', intuition: 'Walk down the left spine and rewire each node to its previous node, saving the right child before overwriting it.', time: 'O(n)', space: 'O(1)' },
  ],
}

function BinaryTreeUpsideDownVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <BinaryTreeUpsideDownScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><BinaryTreeUpsideDownVisualizer /></StoryGuideContext.Provider>
}
