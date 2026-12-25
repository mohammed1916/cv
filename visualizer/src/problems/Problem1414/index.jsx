import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1414',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Target value k (integer)',
  url: 'https://leetcode.com/problems/find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/',
  complexity: 'O(log k) time and space for the greedy picks and the Fibonacci list, since the values grow exponentially.',
  question: 'Find the fewest Fibonacci numbers whose sum is exactly k.',
  intuition: 'Fibonacci values grow fast, so taking the largest value that still fits removes the most from the target. The leftover is smaller than the value before the pick, so the remainder shrinks quickly.',
  approaches: [
    { name: 'Greedy largest first', intuition: 'Repeatedly take the largest Fibonacci number that does not exceed what is left.', time: 'O(log k)', space: 'O(log k)' },
  ],
  examples: [
    { label: 'Four needs two', input: '4' },
    { label: 'Twelve needs three', input: '12' },
    { label: 'Exact Fibonacci', input: '21' },
    { label: 'Just below 34', input: '33' },
    { label: 'Target one', input: '1' },
    { label: 'Upper limit', input: '1000000000' },
  ],
}

const renderVisual = ({ step }) => {
  const { remaining, picks, fibs, chosen } = step.snapshot
  return <>
    <p>Remaining: <strong>{remaining}</strong> · Picks so far: {picks.length ? picks.join(' + ') : 'none'}</p>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {fibs.map(f => <div key={f} style={{
        padding: 12, borderRadius: 6, fontFamily: 'monospace',
        border: '2px solid', borderColor: f === chosen ? 'var(--primary)' : 'var(--border)',
        background: f === chosen ? 'var(--surface2)' : undefined, color: 'var(--text)',
      }}>{f}</div>)}
    </div>
  </>
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FibonacciSumCount() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Take the largest fit.</strong> Fibonacci values grow fast, so the largest value not above the remainder leaves the smallest remainder to cover.</p>
      <p><strong>Why this is fewest.</strong> The remainder after each pick is smaller than the value before the pick, and this property is what makes the greedy count the minimum.</p>
    </>} />
}
