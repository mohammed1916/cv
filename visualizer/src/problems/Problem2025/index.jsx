import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2025',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer array and replacement value k (JSON)',
  url: 'https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/',
  complexity: 'O(n^2) in this direct form (n capped at 30 here); a difference map gives O(n) per change.',
  question: "Count the ways to partition an array at an index, allowing one value to change so that the two sums match.",
  approaches: [
    { name: "Prefix sums and hash counts", intuition: "Track the differences of prefix sums and count matches while considering the one change.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Change to fix', input: '{"nums":[1,2,3],"k":4}' },
    { label: 'Equal split', input: '{"nums":[1,1,1,1],"k":1}' },
    { label: 'Negative pivot', input: '{"nums":[-1,4,-1,2],"k":-3}' }, { label: "Two zeros", input: "{\"nums\":[0,0],\"k\":0}" }, { label: "Equal values", input: "{\"nums\":[3,3,3],\"k\":6}" }, { label: "Extreme values", input: "{\"nums\":[100,-100,100,-100],\"k\":100}" }, { label: "Long run: 30 values", input: "{\"nums\":[-11,-96,-89,-47,-5,47,27,9,-65,-61,-83,14,-99,-63,-20,-66,81,-54,51,84,-48,95,-65,-25,58,74,95,95,77,-32],\"k\":-37}" },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { nums, k, total, leftSums, change, count } = step.snapshot
    return <>
      <table aria-label="Pivot sums" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
        <thead><tr><th style={{ padding: '2px 6px' }}>index</th>{nums.map((_, i) => <th key={i} style={{ padding: '2px 6px' }}>{i}</th>)}</tr></thead>
        <tbody>
          <tr><th style={{ padding: '2px 6px', textAlign: 'left' }}>value</th>{nums.map((v, i) => <td key={i} style={{
            border: '1px solid var(--border)', padding: '2px 6px', textAlign: 'center',
            background: change && change.index === i ? 'var(--primary-glow)' : 'transparent',
          }}>{change && change.index === i ? `${v}→${k}` : v}</td>)}</tr>
          <tr><th style={{ padding: '2px 6px', textAlign: 'left' }}>left sum</th>{nums.map((_, i) => <td key={i} style={{ border: '1px solid var(--border)', padding: '2px 6px', textAlign: 'center' }}>{i >= 1 ? leftSums[i] : '-'}</td>)}</tr>
        </tbody>
      </table>
      <p>Total <strong>{total}</strong>. Pivot p is valid when its left sum is half the total.</p>
      <p>{change ? <>Changing index <strong>{change.index}</strong> to {k} (delta {change.delta}) gives <strong>{count}</strong> valid pivot(s).</> : <>Without changes: <strong>{count}</strong> valid pivot(s).</>}</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function MaximumWaysToPartition() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>Changing one value moves the left sum of every pivot on one side of it by the change, so the valid pivots for that change are found by matching a single difference value.</p>}
    />
  )
}
