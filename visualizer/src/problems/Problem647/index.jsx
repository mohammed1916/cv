import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/palindromic-substrings.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromeExpansionScene from './PalindromeExpansionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '647',
  intuition: 'We do this step and repeat it until every centre has been expanded.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Lowercase string (visual limit: 40 characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n²) worst case: each of the 2n − 1 centres can expand up to n characters. Space is O(1) for the solver; the visual keeps only the latest palindromes.',
  question: 'Given a string, count the palindromic substrings. Substrings are counted by position, so a repeated text at different positions counts each time.',
  approaches: [
    { name: 'Expand around centres', intuition: 'A palindrome is symmetric about a centre. Try each of the 2n − 1 centres (one character, or two adjacent characters) and expand outward while the ends match. Each successful step is one palindrome.', time: 'O(n²)', space: 'O(1)' },
  ],
}

function PalindromicSubstringsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PalindromeExpansionScene run={run} step={step} />} />
}

export default withProblemStory(PalindromicSubstringsVisualizer, storyGuide);
