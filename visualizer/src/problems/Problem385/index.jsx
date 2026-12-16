import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--385.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MiniParserScene from './MiniParserScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '385',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Serialized integer or nested list',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n) for a serialization of length n, since each character is read once. Space is O(d) for the stack, where d is the maximum nesting depth.',
  question: 'Parse a string made of nested lists and integers into a value that holds integers and lists, one level at a time.',
  approaches: [
    { name: 'Explicit stack', intuition: 'Push a list at each "[", build numbers character by character, store each finished number in the list on top, and pop a list at each "]".', time: 'O(n)', space: 'O(d)' },
  ],
}

function MiniParserVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MiniParserScene run={run} step={step} />} />
}

export default withProblemStory(MiniParserVisualizer, storyGuide);
