import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--409.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromeTallyScene from './PalindromeTallyScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '409',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Letters (upper and lower case are different)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) for n letters: one pass to count and at most 52 letters to combine. Space is O(k) for the k distinct letters, which is at most 52.',
  question: 'Given letters of both cases, find the length of the longest palindrome that can be written with them, using any subset of the letters in any order.',
  approaches: [
    { name: 'Count and pair', intuition: 'Each letter with count c gives floor(c / 2) mirrored pairs. Add 2 per pair, then add 1 for a centre if any count was odd.', time: 'O(n)', space: 'O(1) for a fixed alphabet' },
  ],
}

function LongestPalindromeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PalindromeTallyScene run={run} step={step} />} />
}

export default withProblemStory(LongestPalindromeVisualizer, storyGuide);
