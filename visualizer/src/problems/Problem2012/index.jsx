import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2012',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer array of length 3 to 30 (JSON)',
  url: 'https://leetcode.com/problems/sum-of-beauty-in-the-array/',
  complexity: 'O(n) time with prefix maxima and suffix minima.',
  question: "Sum the beauty of each middle element of an array, where an element is beautiful if it is larger than all values to its left and smaller than all values to its right.",
  approaches: [
    { name: "Prefix maximum and suffix minimum", intuition: "Precompute prefix maxima and suffix minima, then check the two conditions at each index.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Every interior value earns two', input: '[4,6,9,12,15]' },
    { label: 'Equal neighbours', input: '[1,3,3,5]' },
    { label: 'Local neighbours only', input: '[1,4,5,2,6]' },
    { label: 'Descending', input: '[9,7,4,2]' },
    { label: 'Single interior position', input: '[1,5,9]' },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { nums, prefixMax, suffixMin, index, beauty, total } = step.snapshot
    return <>
      <table aria-label="Prefix maxima and suffix minima" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
        <tbody>
          <tr><th style={{ padding: '2px 6px', textAlign: 'left' }}>value</th>{nums.map((v, i) => <td key={i} style={{
            border: '1px solid var(--border)', padding: '2px 6px', background: i === index ? 'var(--primary-glow)' : 'transparent',
          }}>{v}</td>)}</tr>
          <tr><th style={{ padding: '2px 6px', textAlign: 'left' }}>max left</th>{prefixMax.map((v, i) => <td key={i} style={{ border: '1px solid var(--border)', padding: '2px 6px' }}>{v}</td>)}</tr>
          <tr><th style={{ padding: '2px 6px', textAlign: 'left' }}>min right</th>{suffixMin.map((v, i) => <td key={i} style={{ border: '1px solid var(--border)', padding: '2px 6px' }}>{v}</td>)}</tr>
        </tbody>
      </table>
      <p>{index >= 0 ? <>Index <strong>{index}</strong> has beauty <strong>{beauty}</strong>.</> : 'Scanning the interior indices.'} Total: <strong>{total}</strong>.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function SumOfBeautyInArray() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>An index is beautiful globally when everything to its left is smaller and everything to its right is larger; prefix maxima and suffix minima test that in constant time.</p>}
    />
  )
}
