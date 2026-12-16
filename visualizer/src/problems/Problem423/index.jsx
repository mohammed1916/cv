import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reconstruct-original-digits.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DigitWordsScene from './DigitWordsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '423',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Jumbled letters (lowercase, a valid jumble of the number words)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for a string of n letters: one count pass, then constant work for the ten digits. Space is O(1) for the letter table (at most 15 distinct letters).',
  question: 'Given letters that were shuffled from the English words for the digits zero to nine, rebuild the digits in increasing order.',
  approaches: [
    { name: 'Unique letters, then subtract', intuition: 'Some digits have a letter no other digit word uses (z, w, u, x, g). Resolve those first, then subtract their letters from the shared letters of the remaining digits.', time: 'O(n)', space: 'O(1)' },
  ],
}

function OriginalDigitsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DigitWordsScene run={run} step={step} />} />
}

export default withProblemStory(OriginalDigitsVisualizer, storyGuide);
