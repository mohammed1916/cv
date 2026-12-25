import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1460',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with target and arr (JSON)',
  url: 'https://leetcode.com/problems/make-two-arrays-equal-by-reversing-subarrays/',
  complexity: 'O(n) expected time and O(n) space: one tally pass over each array and one check of the balances.',
  question: 'Decide whether one array can be turned into another by reversing subarrays.',
  intuition: 'Reversals can reorder values freely, so only the number of copies of each value has to match. One balance per value, raised by target and lowered by arr, shows whether the copies agree.',
  approaches: [
    { name: 'Frequency tally', intuition: 'Reversals can reorder anything, so equal value counts are enough; compare the two tallies.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Shuffled distinct values', input: '{"target":[4,1,3,2],"arr":[2,3,1,4]}' },
    { label: 'Extra copy of one value', input: '{"target":[6,6,2],"arr":[2,6,2]}' },
    { label: 'Mirror image', input: '{"target":[5,8,2,8,1],"arr":[1,8,2,8,5]}' },
    { label: 'Twelve values with repeats', input: '{"target":[3,3,7,1,20,20,7,3,11,1,11,5],"arr":[20,5,1,11,7,3,3,20,11,7,1,3]}' },
    { label: 'Twelve values, one changed', input: '{"target":[3,3,7,1,20,20,7,3,11,1,11,5],"arr":[20,5,1,11,7,3,3,20,11,7,1,4]}' },
    { label: 'Single shared value', input: '{"target":[9],"arr":[9]}' },
  ],
}

const sign = n => (n > 0 ? `+${n}` : String(n))

const renderVisual = ({ run, step }) => {
    const { entries, side, index, mismatch } = step.snapshot
    const { target, arr } = run.input
    const sorted = [...entries].sort((a, b) => a.value - b.value)
    return <>
      <IndexedSequence label="target" length={target.length} valueAt={i => target[i]} active={side === 'target' ? index : -1} />
      <IndexedSequence label="arr" length={arr.length} valueAt={i => arr[i]} active={side === 'arr' ? index : -1} />
      <p>{side === null ? 'Balances after the passes so far.' : `Reading ${side === 'target' ? 'target' : 'arr'}[${index}].`}</p>
      <table aria-label="Balance per value" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
        <thead><tr><th>value</th><th>target minus arr so far</th><th>zero?</th></tr></thead>
        <tbody>
          {sorted.length === 0 && <tr><td colSpan={3}>no values yet</td></tr>}
          {sorted.map(({ value, count }) => <tr key={value} style={{
            background: mismatch && mismatch.value === value ? 'var(--surface2)' : 'transparent',
          }}>
            <td style={{ padding: '2px 10px' }}>{value}</td>
            <td style={{ padding: '2px 10px', textAlign: 'right' }}>{sign(count)}</td>
            <td style={{ padding: '2px 10px' }}>{count === 0 ? 'yes' : 'no'}</td>
          </tr>)}
        </tbody>
      </table>
    </>
  }
const renderReasoning = () => <>
    <p><strong>Why order is free:</strong> reversing a two-element subarray swaps neighbours, and neighbouring swaps can produce any arrangement.</p>
    <p><strong>What must match:</strong> how many times each value appears. A single balance per value captures this, so every balance must end at zero.</p>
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

export default function ReverseToEqual() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
