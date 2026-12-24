import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyGuide from './storyGuide.json'
import edgeCaseData from './edgeCaseData.json'

// Examples are authored for this page; none is copied from a problem statement. Each is distinct.
const definition = {
  number: '1672',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Customers as JSON array of balance lists',
  url: 'https://leetcode.com/problems/richest-customer-wealth/',
  complexity: 'O(m * n) time for m customers with n bank balances each, and O(1) extra space beyond the running totals.',
  question: "Find the largest total balance held by a single customer across all their accounts.",
  intuition: 'A customer is one row, so add each row once and keep the largest row total seen so far. Balances are never compared on their own.',
  approaches: [
    { name: "Sum each row", intuition: "Sum each customer's balances and keep the largest total.", time: "O(m * n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed banks', input: '[[4,4],[10,1],[3,3,3]]' },
    { label: 'Single bank', input: '[[5],[0,0],[9,2,2]]' },
    { label: 'One customer, one account', input: '[[5]]' },
    { label: 'Equal totals', input: '[[3,3],[2,4]]' },
    { label: 'Zero balances', input: '[[0]]' },
    { label: 'Four customers, richest last', input: '[[2,2,6],[9,1],[4,4,4,1],[0,30,2]]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const { row, totals = [], best, bestIndex } = step.snapshot
    return <>
      <table aria-label="Customer totals" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
        <thead><tr><th>customer</th><th>balances</th><th>total</th></tr></thead>
        <tbody>{run.input.map((balances, i) => <tr key={i} style={{ background: i === row ? 'var(--surface2)' : 'transparent', fontWeight: i === bestIndex ? 700 : 400 }}>
          <td>{i + 1}</td><td>{balances.join(' + ')}</td><td>{totals[i] ?? '-'}</td></tr>)}</tbody>
      </table>
      <p>Best so far: {best}{bestIndex !== null && bestIndex !== undefined ? ` (customer ${bestIndex + 1})` : ''}</p>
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

export default function RichestCustomer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} storyguide={storyGuide} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Two steps per customer:</strong> add the balances of one customer, then compare that customer total with the best total so far.</p>
    <p><strong>Customers, not banks:</strong> the answer is a row total, so individual balances never decide the winner.</p>
  </>} />
}
