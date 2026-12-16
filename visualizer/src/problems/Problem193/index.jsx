import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/valid-phone-numbers.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ValidPhoneNumbersScene from './ValidPhoneNumbersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '193',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'File contents (one line per row)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input.join('\n') })),
  intuition: 'We check each line and repeat until the file has no lines left.',
  complexity: 'Time is O(total characters) because each line is checked once. Extra space is O(output).',
  question: 'Given a text file with one entry per line, print only the lines that are phone numbers in the two accepted shapes, in file order.',
  approaches: [
    { name: 'Line-by-line pattern filter', intuition: 'Test each line against the two accepted shapes and print the ones that match, in order.', time: 'O(total characters)', space: 'O(output)' },
  ],
};

function ValidPhoneNumbersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ValidPhoneNumbersScene run={run} step={step} />} />;
}

export default withProblemStory(ValidPhoneNumbersVisualizer, storyGuide);
