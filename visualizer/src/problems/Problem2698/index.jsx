import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a zero total.' },
    { id: 'check', label: 'Check i', description: 'Test whether the digits of i squared can be cut into pieces summing to i.' },
    { id: 'add', label: 'Add square', description: 'The square counts, so add it to the total.' },
    { id: 'done', label: 'Complete', description: 'Report the punishment number.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"n": value}',
  url: 'https://leetcode.com/problems/find-the-punishment-number-of-an-integer/',
  complexity: 'Each square has at most 2^(digits-1) cut patterns, so the search is small for n up to 1000. The visualization caps n at 100.',
  question: "Given a positive integer n, return the sum of squares of all numbers up to n that can be split into contiguous parts whose sums add up to the number itself.",
  approaches: [
    { name: "Search over splits", intuition: "For each square, try every way to split its digits into parts and check whether they sum to the number.", time: "exponential in digits", space: "O(digits)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":10}' },
    { label: 'Example 2', input: '{"n":37}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Largest n', input: '{"n":100}' },
    { label: 'Mid-range n', input: '{"n":82}' },
    { label: 'Long run: n = 99', input: '{"n":99}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Largest n', input: '{"n":100}' },
    { label: 'Mid-range n', input: '{"n":82}' },
    { label: 'Long run: n = 99', input: '{"n":99}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Candidates i" length={run.input.n} valueAt={i => i + 1} active={(step.i ?? 0) - 1} roleAt={i => run.counted.includes(i + 1) ? 'counted' : ''} />
    <output aria-label="Total">{`Square ${step.square ?? '-'} for i = ${step.i ?? '-'}; running total ${step.total}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function PunishmentNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Cutting the digits of i squared into pieces is a search: after each piece, the remaining target shrinks by that piece's value.</p>
    <p>A piece that already exceeds the target ends that branch, so most cut patterns are never tried.</p>
  </>} />
}
