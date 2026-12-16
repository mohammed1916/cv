import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/decode-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem394Scene from './Problem394Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '394',
  intuition: 'We read each character, push the saved text on an opening bracket and pop it on a closing bracket, repeating until the string ends.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Encoded string (letters, digits, brackets)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(output length) for the expansion, since each output character is appended once per group it sits in. Space is O(depth + output length) for the stack and text.',
  question: 'Given an encoded string such as k[text], expand every group so that k copies of text appear in place, groups may nest, and counts can have several digits.',
  approaches: [
    { name: 'Stack of saved prefixes', intuition: 'Save the text and count before each "[", build the inner text, and on "]" repeat it and join it to the saved prefix.', time: 'O(output length)', space: 'O(depth + output length)' },
  ],
}

function Problem394Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem394Scene run={run} step={step} />} />
}

export default withProblemStory(Problem394Visualizer, storyGuide);
