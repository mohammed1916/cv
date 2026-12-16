import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--405.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import HexConversionScene from './HexConversionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '405',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Integer num (−2147483648 to 2147483647)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.num) })),
  complexity: 'Time is O(1) because a 32-bit value has at most eight hex digits. Space is O(1) apart from the output string.',
  question: 'Convert a 32-bit signed integer to its hexadecimal string, using two\'s complement for negative values.',
  approaches: [
    { name: 'Repeated nibble extraction', intuition: 'Take the lowest four bits as one hex digit, shift them away, and repeat. Negative values are first mapped to their unsigned 32-bit form.', time: 'O(1)', space: 'O(1)' },
  ],
}

function ConvertToHexVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <HexConversionScene run={run} step={step} />} />
}

export default withProblemStory(ConvertToHexVisualizer, storyGuide);
