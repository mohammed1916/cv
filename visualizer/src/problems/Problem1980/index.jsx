import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1980',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Unique binary strings of length n (JSON)',
  url: 'https://leetcode.com/problems/find-unique-binary-string/',
  complexity: 'O(n) time and O(n) extra space for the answer, with n strings of length n.',
  question: "Given n distinct binary strings of length n, return a binary string of length n that is not in the list.",
  approaches: [
    { name: "Diagonal flip", intuition: "Flip the i-th bit of the i-th string; the result differs from every string at one position.", time: "O(n^2)", space: "O(n)" },
    { name: "Enumerate and check", intuition: "Generate binary strings in order and return the first one not in a set.", time: "O(2^n * n)", space: "O(2^n)" },
  ],
  examples: [
    { label: 'Two rows', input: '["10","11"]' },
    { label: 'Three rows', input: '["000","111","010"]' },
    { label: 'Four rows', input: '["0110","1011","0001","1100"]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { nums, index, answer } = step.snapshot
    const n = nums.length
    return <>
      <table aria-label="Diagonal of the input grid" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
        <tbody>{nums.map((row, r) => <tr key={row}>
          {[...row].map((bit, c) => <td key={c} style={{
            border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'center',
            background: r === c ? 'var(--surface2)' : 'transparent',
            color: 'var(--text)', fontWeight: r === c && r === index ? 700 : 400,
          }}>{bit}</td>)}
        </tr>)}</tbody>
      </table>
      <p>Diagonal cell <strong>{index >= 0 ? `[${index}][${index}]` : 'none yet'}</strong> is flipped into the answer.</p>
      <p>Answer so far: <strong>{answer || '(empty)'}</strong> of length {n}</p>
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

export default function FindUniqueBinaryString() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <p>Bit i of the answer differs from bit i of row i, so the answer cannot equal row i for any i.</p>} />
}
