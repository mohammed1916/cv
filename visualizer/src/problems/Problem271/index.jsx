import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/encode-decode-strings.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import EncodeDecodeScene from './EncodeDecodeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '271',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of strings',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.strs) })),
  complexity: 'Time is O(total characters) for encoding and decoding. Space is O(total characters) for the encoded string and the output.',
  question: 'Design a way to turn a list of strings into one string and back again, so that decoding returns the exact same list, including empty strings.',
  approaches: [
    { name: 'Length prefix', intuition: 'Write each word as its length, a # separator, then the word. Decoding reads the length first, so the word can contain any characters.', time: 'O(total length)', space: 'O(total length)' },
  ],
}

function EncodeDecodeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <EncodeDecodeScene run={run} step={step} />} />
}

export default withProblemStory(EncodeDecodeVisualizer, storyGuide);
