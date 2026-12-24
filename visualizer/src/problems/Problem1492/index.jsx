import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1492',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and k (JSON)',
  url: 'https://leetcode.com/problems/the-kth-factor-of-n/',
  complexity: 'O(n) time and O(1) extra space for the scan, or O(sqrt n) with paired divisors when a faster method is needed.',
  question: "Return the k-th smallest divisor of n, or -1 if there are fewer than k.",
  approaches: [
    { name: "Divisor scan", intuition: "Count divisors upward from 1 and stop at the k-th.", time: "O(n)", space: "O(1)" },
    { name: "Paired divisors up to sqrt(n)", intuition: "Each divisor below the square root pairs with n divided by it.", time: "O(sqrt n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Eighteen, fourth', input: '{"n":18,"k":4}' },
    { label: 'Thirty, fifth', input: '{"n":30,"k":5}' },
    { label: 'Ten, third', input: '{"n":10,"k":3}' },
    { label: 'Square of seven, third', input: '{"n":49,"k":3}' },
    { label: 'Two, third: too few', input: '{"n":2,"k":3}' },
    { label: 'Long run: 720 has 30 factors', input: '{"n":720,"k":30}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const { n, k } = run.input
      const { candidate, count, factors } = step.snapshot
      const cells = Array.from({ length: n }, (_, i) => i + 1)
      return <>
        <div role="img" aria-label="Candidates from 1 to n" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {cells.map(d => <div key={d} data-candidate={d} style={{
            width: 30, textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box', color: 'var(--text)',
            border: `${d === candidate ? 2 : 1}px solid ${d === candidate ? 'var(--text)' : 'var(--border)'}`,
            background: factors.includes(d) ? '#bbf7d0' : 'transparent',
          }}>{d}</div>)}
        </div>
        <p>Factors found in ascending order: {factors.length ? factors.join(', ') : 'none yet'}. Target: factor number {k}. Count so far: {count}.</p>
      </>
    }
const renderReasoning = () => <>
      <p><strong>Ascending order is free:</strong> testing candidates from 1 upward finds factors in sorted order, so the kth one found is the answer.</p>
      <p><strong>Stop early:</strong> once the count reaches k, the rest of the scan is unnecessary.</p>
    </>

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

export default function KthFactor() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
