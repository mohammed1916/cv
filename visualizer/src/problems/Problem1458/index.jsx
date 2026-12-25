import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1458',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums1 and nums2 (JSON)',
  url: 'https://leetcode.com/problems/max-dot-product-of-two-subsequences/',
  complexity: 'O(m * n) time and O(m * n) space for lists of lengths m and n; this view caps each list at 12 values.',
  question: "Choose non-empty subsequences from two arrays to maximise the sum of their pairwise dot products.",
  approaches: [
    { name: "2D dynamic programming", intuition: "Each cell is the best value using a prefix of each array, with the option of pairing the current values.", time: "O(m * n)", space: "O(m * n)" },
  ],
  examples: [
    { label: 'Skip inside both lists', input: '{"nums1":[3,-9,2],"nums2":[4,9,5]}' },
    { label: 'All negative, one pair forced', input: '{"nums1":[-3,-5,-7],"nums2":[2]}' },
    { label: 'Two negatives make a positive', input: '{"nums1":[-4,-9],"nums2":[-2,-1]}' },
    { label: 'Repeated values', input: '{"nums1":[3,3],"nums2":[3,3]}' },
    { label: 'Alternating signs, 8 each', input: '{"nums1":[1,-2,3,-4,5,-6,7,-8],"nums2":[-1,2,-3,4,-5,6,-7,8]}' },
    { label: 'Extreme values, 12 each', input: '{"nums1":[10,10,10,10,10,10,10,10,10,10,10,10],"nums2":[10,10,10,10,10,10,10,10,10,10,10,10]}' },
  ],
}

const fmt = v => (v === null ? '-inf' : String(v))

function DpTable({ step }) {
  const { nums1, nums2, i, j, table, pair, a, b } = step.snapshot
  return <>
    <div role="img" aria-label="Dynamic programming table" style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 13 }}>
        <thead>
          <tr>
            <th />
            <th>0</th>
            {nums2.map((v, c) => <th key={c}>{v}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.map((row, r) => <tr key={r}>
            <th>{r === 0 ? '0' : nums1[r - 1]}</th>
            {row.map((v, c) => {
              const current = r === i && c === j
              return <td key={c} data-cell={`${r},${c}`} style={{
                padding: '4px 8px', border: `${current ? 2 : 1}px solid ${current ? 'var(--text)' : 'var(--border)'}`,
                background: current ? 'var(--surface2)' : 'transparent', textAlign: 'right', color: 'inherit',
              }}>{fmt(v)}</td>
            })}
          </tr>)}
        </tbody>
      </table>
    </div>
    <p>{i === null ? 'Borders are set; no pair is under consideration.' : `Cell (${i}, ${j}): pair ${a} with ${b}${pair !== null && pair !== undefined ? `, candidate ${pair}` : ''}.`}</p>
  </>
}

const renderVisual = ({ step }) => <DpTable step={step} />
const renderReasoning = () => <>
      <p><strong>Three options per cell:</strong> skip the current element of the first list, skip the current element of the second list, or use the current pair.</p>
      <p><strong>Nonempty rule:</strong> the pair may only add to a previous total when that total is positive; otherwise the pair starts fresh, which keeps the answer nonempty.</p>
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

export default function MaxDotProduct() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
