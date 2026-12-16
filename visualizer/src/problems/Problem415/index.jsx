import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--415.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AddStringsScene from './AddStringsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '415',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two digit strings (JSON array, for example ["70839","4067"])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify([example.num1, example.num2]) })),
  complexity: 'Time is O(max(m, n)) for digit counts m and n: one column per position. Space is O(max(m, n)) for the answer.',
  question: 'Add two non-negative integers that are given as decimal strings, without converting the whole string to a number.',
  approaches: [
    { name: 'Column addition with carry', intuition: 'Walk both strings from the right, add the two digits and the carry, write the ones digit, and pass the tens digit left.', time: 'O(max(m, n))', space: 'O(max(m, n))' },
  ],
};

function AddStringsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AddStringsScene run={run} step={step} />} />;
}

export default withProblemStory(AddStringsVisualizer, storyGuide);
