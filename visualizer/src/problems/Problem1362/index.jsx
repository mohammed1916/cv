import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Targets', description: 'The answer is a factor pair of num plus 1 or num plus 2.' },
    { id: 'search', label: 'Search', description: 'Scan down from the square root to the nearest divisor.' },
    { id: 'done', label: 'Complete', description: 'Keep the pair with the smaller gap.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with num from 1 to 1000000000, for example {"num":8}',
  url: 'https://leetcode.com/problems/closest-divisors/',
  complexity: 'O(sqrt(num)) time for each of the two targets.',
  question: "Find two integers whose product is closest to num plus one or plus two.",
  approaches: [
    { name: "Divisor search up to square root", intuition: "Try divisors up to the square root of each target and keep the closest pair.", time: "O(sqrt(num))", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"num":8}' },
    { label: 'Example 2', input: '{"num":123}' },
    { label: "Smallest number", input: "{\"num\":1}" },
    { label: "Square target wins", input: "{\"num\":8994000}" },
    { label: "Near the largest number", input: "{\"num\":999999839}" },
    { label: "Long run: 9-digit value", input: "{\"num\":912348538}" },
  ],
}

// A factor pair drawn as a rectangle: width a, height b, area target.
function PairRectangle({ pair }) {
  const [a, b] = pair
  const scale = 140 / Math.max(a, b)
  return <div aria-label={`Rectangle ${a} by ${b}`} style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
    <div style={{ width: a * scale, height: b * scale, border: '2px solid var(--primary)', background: 'var(--surface2)', display: 'grid', placeItems: 'center', minWidth: 24, minHeight: 24 }}>
      {a} x {b}
    </div>
  </div>
}

export default function ClosestDivisors() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <RecordStateTable label="Targets and their factor pairs" columns={['target', 'square root', 'pair', 'gap']}
      activeRow={run.targets.findIndex(t => t === step.target)}
      rows={run.targets.map((t, i) => ({
        target: t,
        'square root': Math.floor(Math.sqrt(t)),
        pair: run.pairs[i] ? `${run.pairs[i][0]} x ${run.pairs[i][1]}` : 'searching',
        gap: run.pairs[i] ? run.pairs[i][1] - run.pairs[i][0] : '—',
      }))} />
    <p><strong>Candidates tried:</strong> {step.scanned.length ? step.scanned.join(' → ') : step.candidate ?? 'none'}</p>
    {step.pairs.length > 0 && <PairRectangle pair={step.pairs[step.pairs.length - 1]} />}
    <output aria-label="Pairs found">{`Pairs found: ${step.pairs.map(p => `${p[0]} x ${p[1]}`).join(', ') || 'none yet'}`}</output>
  </>} renderReasoning={() => <>
    <p>The closest factor pair of a number is the pair nearest its square root. Scanning down from the square root finds it first.</p>
    <p>Only num plus 1 and num plus 2 need checking, since one of them is always a product of two integers close together.</p>
  </>} />
}
