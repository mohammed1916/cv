import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1567',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers (JSON)',
  url: 'https://leetcode.com/problems/maximum-length-of-subarray-with-positive-product/',
  complexity: 'O(n) time and O(1) extra space: one pass that keeps two running lengths.',
  question: "Find the longest subarray whose product is positive.",
  intuition: 'Keep the longest positive-product and negative-product runs that end at each position. A negative value swaps them, and a zero resets both.',
  approaches: [
    { name: "Two running lengths", intuition: "Track the longest positive and negative product lengths that end at each position.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '[2,-3,4,-1,5]' },
    { label: 'Zero splits', input: '[3,-1,-2,0,5,-4]' },
    { label: 'All negative', input: '[-4,-2,-7]' },
    { label: 'Single value', input: '[5]' },
    { label: 'All zeros', input: '[0,0,0]' },
    { label: 'Largest: 16 extremes', input: '[9,-9,9,-9,9,-9,9,-9,9,-9,9,-9,9,-9,9,-9]' },
    { label: 'Long run: 16 values', input: '[-5,-2,8,-4,-8,7,-5,-3,5,-4,-8,5,-1,-3,7,-7]' },
  ],
}

// The visual is one array with the running lengths beneath it. GuidedProblemWorkspace reuses it per scene.
function renderVisual({ run, step }) {
  const { index, pos, neg, best } = step.snapshot
  return <>
    <IndexedSequence label="Input array (current index i)" length={run.input.length} active={index ?? -1} valueAt={i => run.input[i]} />
    <table aria-label="Running lengths" style={{ fontFamily: 'monospace', borderCollapse: 'collapse', marginTop: 12, color: 'var(--text)' }}>
      <tbody>
        <tr><th style={{ textAlign: 'left', paddingRight: 12 }}>pos (positive product)</th><td>{pos}</td></tr>
        <tr><th style={{ textAlign: 'left', paddingRight: 12 }}>neg (negative product)</th><td>{neg}</td></tr>
        <tr><th style={{ textAlign: 'left', paddingRight: 12 }}>best so far</th><td>{best}</td></tr>
      </tbody>
    </table>
  </>
}

function renderReasoning() {
  return <>
    <p><strong>Two running lengths:</strong> pos and neg are the longest subarrays ending at the current position with a positive and a negative product. A zero resets both.</p>
    <p><strong>Why swap on negatives:</strong> multiplying by a negative number flips the sign, so the new positive run comes from the old negative run.</p>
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

export default function MaxPositiveProductSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual} renderReasoning={renderReasoning} />
}
