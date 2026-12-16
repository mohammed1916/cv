import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/shortest-palindrome.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ShortestPalindromeScene from './ShortestPalindromeScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '214',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String s (lowercase letters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) and space is O(n) for the combined string of length 2n + 1 and its failure table.',
  intuition: 'The longest palindromic prefix of s is the border at the end of s + "#" + reverse(s), so only the rest of s needs mirroring in front.',
  question: 'Prepend the fewest characters to s so that the whole string becomes a palindrome.',
  approaches: [
    { name: 'KMP failure function', intuition: 'The failure value at the end of s + "#" + reverse(s) is the longest prefix of s that is also a suffix of reverse(s), i.e. the longest palindromic prefix.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ShortestPalindromeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ShortestPalindromeScene run={run} step={step} />} />
}

export default withProblemStory(ShortestPalindromeVisualizer, storyGuide);
