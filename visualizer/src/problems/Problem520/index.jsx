import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/detect-capital.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DetectCapitalScene from './DetectCapitalScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '520',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Word (English letters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.word })),
  intuition: 'Test the three allowed capital shapes in order. The first shape that fits makes the word valid; if none fits, it is invalid.',
  complexity: 'Time is O(n) for a word of length n: three linear scans at most. Space is O(1) beyond the input.',
  question: 'Decide whether a word uses capital letters correctly: all uppercase, all lowercase, or only its first letter uppercase.',
  approaches: [
    { name: 'Three pattern checks', intuition: 'Test the three allowed shapes in turn; any match means the word is valid.', time: 'O(n)', space: 'O(1)' },
  ],
}

function DetectCapitalVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DetectCapitalScene run={run} step={step} />} />
}

export default withProblemStory(DetectCapitalVisualizer, storyGuide);
