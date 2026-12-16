import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--382.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RandomNodeScene from './RandomNodeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

// The Empty preset is dropped: the official list has at least one node.
const examples = authoredExamples
  .filter(example => example.values.length >= 1)
  .map(example => ({ label: example.label, input: JSON.stringify({ values: example.values }) }))

const definition = {
  ...algorithm,
  number: '382',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Input JSON: {"values": [...]}',
  examples,
  complexity: 'Time is O(n) for one pass. Space is O(1) beyond the list itself.',
  question: 'Given a singly linked list, return a random node value so that every node is equally likely, in one pass.',
  approaches: [
    { name: 'Reservoir sampling', intuition: 'At the i-th node, replace the kept value with probability 1/i. Each node survives the later replacements with the same total chance, so every node ends up equally likely.', time: 'O(n)', space: 'O(1)' },
  ],
}

function RandomNodeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RandomNodeScene run={run} step={step} />} />
}

export default withProblemStory(RandomNodeVisualizer, storyGuide);
