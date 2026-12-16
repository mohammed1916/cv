import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/magical-string.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MagicalStringScene from './MagicalStringScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '481',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (whole number)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n): each character of the generated string is written once. Space is O(n) for the string.',
  question: 'Build a string of 1s and 2s in which each character gives the length of the next run of alternating digits, then count the 1s among the first n characters.',
  approaches: [
    { name: 'Generate with a read pointer', intuition: 'Keep a pointer into the string being built. Read its value as a run length, append that many copies of the alternating digit, and move the pointer on.', time: 'O(n)', space: 'O(n)' },
  ],
}

function MagicalStringVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MagicalStringScene run={run} step={step} />} />
}

export default withProblemStory(MagicalStringVisualizer, storyGuide);
