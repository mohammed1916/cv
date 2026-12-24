import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { EXAMPLE_LIST } from './learningSteps.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1664',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of positive integers (JSON)',
  url: 'https://leetcode.com/problems/ways-to-make-a-fair-array/',
  complexity: 'O(n) time and O(1) extra space: two prefix sums per parity, updated while scanning once.',
  question: "Count the indices where removing one element leaves equal sums on the odd and even positions.",
  approaches: [
    { name: "Prefix sums by parity", intuition: "Track running sums for even and odd positions and compare them after removing each index.", time: "O(n)", space: "O(1)" },
  ],
  examples: EXAMPLE_LIST,
}

const cell = { minWidth: 48, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)' }

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
    const nums = run.input
    const { index, newEven, newOdd, fair, count } = step.snapshot
    return <>
      <div role="img" aria-label="Array values with parity" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {nums.map((value, i) => <div key={i} style={{
          ...cell, color: '#1c1917',
          background: index === i ? (fair ? '#bbf7d0' : '#fde68a') : i % 2 === 0 ? '#e0f2fe' : '#f5f5f4',
          outline: index === i ? '2px solid var(--primary)' : 'none',
          opacity: index !== null && index === i ? 1 : 0.95,
        }}>
          <div>{value}</div><small>{i % 2 === 0 ? 'even' : 'odd'} {i}</small>
        </div>)}
      </div>
      {index !== null && newEven !== null && <p>Deleting index {index}: even sum {newEven}, odd sum {newOdd}{fair !== null ? (fair ? ' (fair)' : ' (not fair)') : ''}.</p>}
      <p>Fair deletions counted so far: {count}</p>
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

export default function FairArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Parity flips:</strong> removing one value shifts every later value by one position. Later even positions become odd, and later odd positions become even.</p>
    <p><strong>Prefix plus suffix:</strong> the new even sum is the earlier even sum plus the later odd sum, and the new odd sum is the earlier odd sum plus the later even sum. Totals minus prefixes give the suffixes in constant time per index.</p>
  </>} />
}
