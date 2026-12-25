import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

function DigitStrip({ candidate }) {
  const digits = String(candidate)
  return <div aria-label="Candidate digits">
    <IndexedSequence label="Digits of the candidate" length={digits.length} valueAt={i => digits[i]} roleAt={() => ''} />
  </div>
}

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the number after n.' },
    { id: 'reject', label: 'Reject', description: 'A palindrome whose digit counts are wrong is skipped.' },
    { id: 'found', label: 'Found', description: 'A palindrome where every digit d appears d times is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with integer n (JSON)',
  url: 'https://leetcode.com/problems/next-special-palindrome-number/',
  complexity: 'Scans candidates one at a time after n. The visualization caps n at 5000.',
  question: "Find the smallest special palindrome number that is greater than n.",
  approaches: [
    { name: "Scan forward from n", intuition: "Test each candidate after n until a special palindrome is found.", time: "O(answer - n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":2}' },
    { label: 'Example 2', input: '{"n":33}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Two steps', input: '{"n":2}' },
    { label: 'Largest n', input: '{"n":5000}' },
    { label: 'Long run: n = 4093', input: '{"n":4093}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ step }) => <>
  <DigitStrip candidate={step.candidate} />
  <output aria-label="Candidate">{`Candidate ${step.candidate}`}</output>
  <output aria-label="Palindromes checked">{`Palindromes checked: ${step.checked.join(', ') || 'none yet'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function NextSpecialPalindrome() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A special palindrome must read the same both ways, and each digit d in it must appear exactly d times, so digit 0 can never appear.</p>
  </>} />
}
