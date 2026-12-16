import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/serialize-deserialize-nary-tree.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SerializeNaryScene from './SerializeNaryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '428',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'One root node as JSON, or null',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Time is O(n) for n nodes, because each node is written once and read once. Space is O(n) for the token list and the rebuilt tree.',
  question: 'Design a way to turn an ordered N-ary tree into a string and back, so that the rebuilt tree has the same values and the same children in the same order. Use your own encoding.',
  approaches: [
    { name: 'Preorder with child counts', intuition: 'Write each value followed by its child count, then the children in order. The count tells the reader when a node stops, so no separator is needed for empty children.', time: 'O(n)', space: 'O(n)' },
  ],
}

function SerializeNaryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SerializeNaryScene run={run} step={step} />} />
}

export default withProblemStory(SerializeNaryVisualizer, storyGuide);
