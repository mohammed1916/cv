import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/repeated-dna-sequences.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RepeatedDnaScene from './RepeatedDnaScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '187',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sequence of A, C, G and T',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input[0] })),
  complexity: 'Time is O(n) expected: one hash-set lookup per window, with each ten-letter window hashed in constant size. Space is O(n) for the windows seen.',
  question: 'Given a DNA sequence of A, C, G and T, return every ten-letter substring that occurs more than once. Overlapping windows count.',
  intuition: 'Slide a ten-letter window one step at a time. Keep a set of windows already seen; a window that is already in the set is a repeat, and the set keeps each repeat once.',
  approaches: [
    { name: 'Hash set of seen windows', intuition: 'Slide a ten-letter window. Store each window in a set; if it is already there, record it in a second set so each repeat is reported once.', time: 'O(n)', space: 'O(n)' },
    { name: 'Two-bit encoding with a set', intuition: 'Encode each letter in two bits so a window becomes a 20-bit integer. The rolling value is cheaper to compare than strings.', time: 'O(n)', space: 'O(n)' },
  ],
}

function RepeatedDnaSequencesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RepeatedDnaScene run={run} step={step} />} />
}

export default withProblemStory(RepeatedDnaSequencesVisualizer, storyGuide);
