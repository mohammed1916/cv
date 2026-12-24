import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No letter has a chain yet.' },
    { id: 'letter', label: 'Add letter', description: 'Read the window of letters within k and extend the best chain.' },
    { id: 'done', label: 'Complete', description: 'Report the longest chain over all letters.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters) and k (JSON)',
  url: 'https://leetcode.com/problems/longest-ideal-subsequence/',
  complexity: 'O(n * 26) time and O(26) space for a string of length n. The visualization caps s at 10 letters.',
  question: "Find the longest subsequence where each pair of adjacent letters differs by at most k in alphabet position.",
  approaches: [
    { name: "DP over letters", intuition: "Keep the best subsequence length ending at each letter, and extend it from nearby letters.", time: "O(26 * n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Six letters, k 4', input: '{"s":"mxqabc","k":4}' },
    { label: 'Five letters, k 2', input: '{"s":"zebra","k":2}' },
    { label: 'Single letter, k zero', input: '{"s":"a","k":0}' },
    { label: 'Repeated letters', input: '{"s":"aaaa","k":1}' },
    { label: 'Largest k', input: '{"s":"zyxwvutsrq","k":25}' },
    { label: 'Long run: 10 letters', input: '{"s":"rslflhbsbr","k":12}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Best chain ending in each letter" length={26} valueAt={i => step.best[i]}
      active={step.letter} indexOffset={0}
      roleAt={i => (step.window && i >= step.window[0] && i <= step.window[1] ? 'window' : '')} />
    <output aria-label="Letters">{step.position < 0 ? `Letters of ${run.input.s}` : step.position >= run.input.s.length ? `Answer: ${run.result}` : `Letter ${step.position + 1} of ${run.input.s.length}: ${run.input.s[step.position]}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function LongestIdealSubsequence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Two adjacent letters in an ideal subsequence are at most k apart in the alphabet.</p>
    <p>The best chain ending in a letter only depends on the best chains ending in letters within k of it, so each step reads one window.</p>
  </>} />
}
