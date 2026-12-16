import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/palindrome-pairs.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromePairsScene from './PalindromePairsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '336',
  intuition: 'We try one cut at a time and repeat for every cut of every word until no cut is left.',
  parse: parseInput,
  build: words => assertWorkspaceRun(algorithm, buildTrace(words)),
  inputLabel: 'Words (JSON array, at most 8 in this view)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.inputs) })),
  complexity: 'Time O(n · L²) for n words of maximum length L, from checking every split with a palindrome test. Space O(n · L) for the lookup and the stored words.',
  question: 'Given distinct words, return every ordered pair of different word indices whose concatenation reads the same forwards and backwards.',
  approaches: [
    { name: 'Split and look up the reverse', intuition: 'If the prefix is a palindrome, the matching word must be the reverse of the suffix, and vice versa. A hash lookup finds it without comparing every pair.', time: 'O(n · L²)', space: 'O(n · L)' },
  ],
}

function PalindromePairsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PalindromePairsScene run={run} step={step} />} />
}

export default withProblemStory(PalindromePairsVisualizer, storyGuide);
