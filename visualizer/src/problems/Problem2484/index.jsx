import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty total', description: 'No palindrome has been counted yet.' },
    { id: 'middle', label: 'Middle index', description: 'Count the pairs on each side of this middle digit.' },
    { id: 'done', label: 'Complete', description: 'Report the total modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digit string of 5 to 40 characters (JSON string)',
  url: 'https://leetcode.com/problems/count-palindromic-subsequences/',
  complexity: 'O(n^3) time here for a simple pair count, and O(1) extra space per middle position. The visualization caps input at 40 digits.',
  question: "Count palindromic subsequences of length five in a digit string, modulo a prime.",
  approaches: [
    { name: "Outer pair count per middle", intuition: "For each middle position, count matching outer pairs on the left and right.", time: "O(n^3) in this visual", space: "O(1)" },
  ],
  examples: [
    { label: 'Seven digits, mixed', input: '"7305932"' },
    { label: 'All zeros', input: '"0000000"' },
    { label: 'Minimum length', input: '"12321"' },
    { label: 'All equal digits', input: '"11111"' },
    { label: 'Longest string, 40 digits', input: '"0123456789012345678901234567890123456789"' },
    { label: 'Long run: 40 digits', input: '"4161824995963468476940486380141018121826"' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Digits of s" length={run.input.length} valueAt={index => run.input[index]} active={step.m ?? -1} roleAt={index => (index === step.m ? 'middle' : '')} />
  <output aria-label="Step">{step.message}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PalindromicSubsequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A palindrome of length 5 has a middle digit, a pair of outer digits that match, and a pair of inner digits that match.</p>
    <p>For each middle index, count the matching pairs to its left and to its right, then multiply them by digit.</p>
  </>} />
}
