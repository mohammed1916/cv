import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1913',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of at least four values (e.g. [2,9,4,1,7])',
  url: 'https://leetcode.com/problems/maximum-product-difference-between-two-pairs/',
  complexity: 'O(n log n) time for the sort and O(1) extra space for the two products. The visualization caps the array at 12 values.',
  question: "Given an array, find the largest difference between two products, each formed from two of its values.",
  approaches: [
    { name: "Track two largest and two smallest", intuition: "Scan once and remember the two largest and two smallest values; the answer is the largest product minus the smallest product.", time: "O(n)", space: "O(1)" },
    { name: "Sort", intuition: "Sort the array and read the two largest and two smallest values from the ends.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five values', input: '[2,9,4,1,7]' },
    { label: 'Repeated values', input: '[3,3,8,1]' },
    { label: 'Smallest valid input', input: '[1,2,3,4]' },
    { label: 'Equal values give zero difference', input: '[6,6,6,6,6]' },
    { label: 'Largest allowed values', input: '[10000,1,10000,1,9999]' },
    { label: 'Long run: 12 values', input: '[47,5520,9357,9030,4203,7132,5833,9714,5831,6536,7541,6478]' },
  ],
}

const renderVisual = ({ step }) => <>
  <IndexedSequence label="Sorted values" length={step.sorted.length} valueAt={i => step.sorted[i]}
    active={-1} roleAt={i => (step.roleOf ? step.roleOf(i) : '')} />
  <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 10, background: 'var(--surface2)' }}>
      <strong>Largest product</strong><div>{step.big ?? '-'}</div>
    </div>
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 10, background: 'var(--surface2)' }}>
      <strong>Smallest product</strong><div>{step.small ?? '-'}</div>
    </div>
    <div style={{ border: '2px solid var(--primary)', borderRadius: 8, padding: 10 }}>
      <strong>Difference</strong><div>{step.result ?? '-'}</div>
    </div>
  </div>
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

export default function Problem1913Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>The largest product uses the two biggest values, and the smallest product uses the two smallest. Sorting places both pairs at the ends of the list, so the answer is their difference.</p>
      <p>Repeated values are allowed, but each product must use four distinct positions. A list with fewer than four values is rejected before any step runs.</p>
      {step.message && <p>{step.message}</p>}
    </>}
  />
}
