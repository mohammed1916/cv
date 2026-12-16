import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/serialize-deserialize.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SerializeDeserializeScene from './SerializeDeserializeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '297',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tree (level-order JSON array, null for missing children)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tree) })),
  complexity: 'Serializing visits each node and each missing child once, so O(n) time and O(n) space. Deserializing reads each token once, also O(n).',
  question: 'Turn a binary tree into a string and rebuild the same tree from that string.',
  approaches: [
    { name: 'Preorder with null markers', intuition: 'Write each node value in preorder and write N for each missing child. Reading the tokens in the same order rebuilds the same shape.', time: 'O(n)', space: 'O(n)' },
  ],
}

function SerializeDeserializeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SerializeDeserializeScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why ?? step.message}</p>} />
}

export default withProblemStory(SerializeDeserializeVisualizer, storyGuide);
