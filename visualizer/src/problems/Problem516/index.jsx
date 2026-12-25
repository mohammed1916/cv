import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/longest-palindromic-subsequence.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestPalindromicSubsequenceScene from './LongestPalindromicSubsequenceScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '516',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String of lowercase letters (visual limit: 24 characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  intuition: 'We fill a table of substrings from short to long and repeat for every start position until the whole string is covered; its full-length cell is the answer.',
  complexity: 'Time is O(n²) and space is O(n²) for the interval table. The table can be reduced to O(n) rows when only the length is needed.',
  question: 'Given a string of lowercase letters, find the length of its longest subsequence that reads the same forwards and backwards.',
  approaches: [
    { name: 'Interval DP', intuition: 'Fill dp[i][j] by increasing substring length. Matching ends add two to the inner answer; otherwise drop one end.', time: 'O(n²)', space: 'O(n²)' },
    { name: 'LCS with the reversed string', intuition: 'A palindromic subsequence is a common subsequence of s and its reverse, so the LCS table gives the same answer.', time: 'O(n²)', space: 'O(n)' },
  ],
}

function LongestPalindromicSubsequenceVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Subsequences may skip characters. A single character has length one, and mismatching ends require choosing which end to exclude."}</p>} renderVisual={({ run, step }) => <LongestPalindromicSubsequenceScene run={run} step={step} />} />
}

export default LongestPalindromicSubsequenceVisualizer;
