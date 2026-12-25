import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const fmt = v => (Number.isFinite(v) ? v : v < 0 ? '-∞' : '∞')
const definition = {
  number: '1966',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of distinct integers (e.g. [1,3,2])',
  url: 'https://leetcode.com/problems/binary-searchable-numbers-in-an-unsorted-array/',
  complexity: 'O(n) time and O(n) space for the prefix maxima and suffix minima.',
  question: "Count the numbers in an unsorted array whose value would be found by a binary search from any starting pivot.",
  intuition: "A value is searchable when everything to its left is smaller and everything to its right is larger. Prefix maxima and suffix minima check both sides in one sweep each.",
  approaches: [
    { name: "Prefix maximum and suffix minimum", intuition: "A value is searchable when everything to its left is smaller and everything to its right is larger.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Sorted', input: '[1,2,3,4,5]' },
    { label: 'One survivor', input: '[1,3,2]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Extreme values', input: '[-10000,10000]' },
    { label: 'Long run: twelve values', input: '[-9915,-9663,-7307,-7295,-7077,-6789,-6309,-5704,-5659,-5355,-4590,-4405]' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const nums = run.input.nums
      return <table aria-label="Binary search checks" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th>Position</th>{nums.map((_, i) => <th key={i}>{i}</th>)}</tr></thead>
        <tbody>
          <tr><th>value</th>{nums.map((v, i) => <td key={i} style={{ textAlign: 'center', padding: '4px 8px', border: '1px solid var(--border)', background: i === step.i ? 'color-mix(in srgb, var(--primary) 25%, var(--surface2))' : 'var(--surface2)' }}>{v}</td>)}</tr>
          <tr><th>max to left</th>{nums.map((_, i) => <td key={i} style={{ textAlign: 'center', padding: '4px 8px', border: '1px solid var(--border)' }}>{step.leftMax[i] === undefined ? '' : fmt(step.leftMax[i])}</td>)}</tr>
          <tr><th>min to right</th>{nums.map((_, i) => <td key={i} style={{ textAlign: 'center', padding: '4px 8px', border: '1px solid var(--border)' }}>{step.rightMin[i] === undefined ? '' : fmt(step.rightMin[i])}</td>)}</tr>
          <tr><th>guaranteed</th>{nums.map((_, i) => <td key={i} style={{ textAlign: 'center', padding: '4px 8px', border: '1px solid var(--border)' }}>{step.ok && step.ok[i] !== undefined ? (step.ok[i] ? 'yes' : 'no') : ''}</td>)}</tr>
        </tbody>
      </table>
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

export default function Problem1966Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
