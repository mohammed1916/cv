import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--420.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PasswordCheckerScene from './PasswordCheckerScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '420',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Password (letters, digits, "." or "!", 1 to 50 characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.password })),
  complexity: 'Time is O(n) for a password of n characters: one scan for classes, one scan for runs. Space is O(n) for the list of runs.',
  question: 'Find the fewest single-character insertions, deletions or replacements that make a password strong: 6 to 20 characters, a lowercase letter, an uppercase letter, a digit, and no three equal characters in a row.',
  approaches: [
    { name: 'Greedy on runs and length', intuition: 'Count missing classes and the replacements needed for runs of three. Short passwords need insertions. Long passwords spend their forced deletions first on runs whose length is a multiple of 3 (one deletion each), then on runs with length mod 3 equal to 1 (two each).', time: 'O(n)', space: 'O(n)' },
  ],
}

function PasswordCheckerVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PasswordCheckerScene run={run} step={step} />} />
}

export default withProblemStory(PasswordCheckerVisualizer, storyGuide);
