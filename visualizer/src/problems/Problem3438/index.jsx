import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'count', label: 'Count digits', description: 'Count how many times each digit appears.' },
    { id: 'scan', label: 'Check pair', description: 'Test the pair at this position against the digit counts.' },
    { id: 'found', label: 'Valid pair', description: 'Both digits meet their own count, so this pair is the answer.' },
    { id: 'none', label: 'No pair', description: 'No adjacent pair is valid.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digits (JSON object with s)',
  url: 'https://leetcode.com/problems/find-valid-pair-of-adjacent-digits-in-string/',
  complexity: 'O(n) time and O(1) extra space for ten digit counts. The visualization caps input at 40 digits.',
  question: "Find the first pair of adjacent digits in a string where each digit appears exactly its own value's count in the string.",
  approaches: [
    { name: "Count then scan", intuition: "Count how often each digit appears, then check adjacent pairs against those counts.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"2523533"}' },
    { label: 'Example 2', input: '{"s":"221"}' },
    { label: 'None', input: '{"s":"22"}' },
    { label: 'Smallest string', input: '{"s":"10"}' },
    { label: 'Repeated digit tie', input: '{"s":"5555"}' },
    { label: 'Longest string: 40 digits', input: '{"s":"1234567890123456789012345678901234567890"}' },
    { label: 'Long run: 40 digits', input: '{"s":"9581262820632050933184263045147663016929"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.start}
      roleAt={i => (step.start >= 0 && (i === step.start || i === step.start + 1) ? 'pair' : '')} />
    <output aria-label="Digit counts">{step.counts.map((c, d) => `${d}:${c}`).join('  ')}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindValidPairOfAdjacentDigits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A digit d is valid only when it appears exactly d times in the whole string, and the pair must be two different digits.</p>
  </>} />
}
