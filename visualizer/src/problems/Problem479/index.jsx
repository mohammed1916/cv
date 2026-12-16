import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/largest-palindrome-product.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromeFactorScene from './PalindromeFactorScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '479',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (number of digits in each factor, 1 to 8)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is at most the number of palindromes scanned times the divisors tried, which is small for n ≤ 8 because the answer appears near the top. Space is O(1) beyond the answer.',
  question: 'Given n, return the largest palindromic number that is the product of two n-digit numbers.',
  approaches: [
    { name: 'Palindromes from the top', intuition: 'Build palindromes of 2n digits from their left halves, largest first. The first one with two n-digit factors is the answer.', time: 'Small for n ≤ 8', space: 'O(1)' },
    { name: 'Factor pairs with bounds', intuition: 'Try pairs of n-digit factors from the largest product down and stop as soon as a palindrome appears. Used as the independent check.', time: 'O(10^n) pairs in the worst case', space: 'O(1)' },
  ],
}

function LargestPalindromeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PalindromeFactorScene run={run} step={step} />} />
}

export default withProblemStory(LargestPalindromeVisualizer, storyGuide);
