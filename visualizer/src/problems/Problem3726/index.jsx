import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Digits', description: 'Write n in decimal.' },
    { id: 'scan', label: 'Scan', description: 'Visit the next digit.' },
    { id: 'check', label: 'Drop zero', description: 'A zero digit is skipped.' },
    { id: 'keep', label: 'Keep', description: 'A nonzero digit joins the result.' },
    { id: 'done', label: 'Result', description: 'Read the kept digits as an integer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (positive integer)',
  url: 'https://leetcode.com/problems/remove-zeros-in-decimal-representation/',
  complexity: 'O(d) time for d decimal digits, with one pass over the digits.',
  question: "Remove all zero digits from a number's decimal representation and return the result.",
  approaches: [
    { name: "Digit scan", intuition: "Scan the digits once and keep the non-zero digits in order.", time: "O(d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Scattered zeros', input: '{"n":1020030}' },
    { label: 'Trailing zeros', input: '{"n":1000}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Single digit', input: '{"n":7}' },
    { label: 'Largest allowed', input: '{"n":1000000000000}' },
    { label: 'Long run: 12 digits', input: '{"n":987654321098}' },
  ],
}

const digitsOf = run => String(run.input.n).split('')

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="digits of n" length={digitsOf(run).length} valueAt={i => digitsOf(run)[i]} active={step.at}
      roleAt={i => (step.kept !== undefined && i === step.at && step.ok === false ? 'dropped' : '')} />
    <output aria-label="Kept digits">{`kept = ${step.kept || '(empty)'}`}</output>
  </>

const renderReasoning = () => <>
    <p>Each digit is either a zero, which is dropped, or a nonzero digit, which is appended in order.</p>
    <p>Reading the kept digits back as an integer removes any leading zeros automatically.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function RemoveZerosInDecimalRepresentation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
