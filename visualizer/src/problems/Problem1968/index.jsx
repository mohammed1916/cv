import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1968',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of distinct integers (e.g. [10,-4,7,3])',
  url: 'https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/',
  complexity: 'O(n log n) time for the sort and O(n) for the interleave.',
  question: "Rearrange an array so that no element equals the average of its two neighbours.",
  approaches: [
    { name: "Sort and interleave halves", intuition: "Sort, then alternate values from the lower half and the upper half.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four values', input: '[10,-4,7,3]' },
    { label: 'Negative values and zero', input: '[-2,8,4,-6,0,12]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
      <div aria-label="Sorted values split at the midpoint" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {step.sorted.map((v, i) => <span key={i} style={{ minWidth: 40, textAlign: 'center', padding: '6px 8px', borderRadius: 6, border: '1px solid var(--border)', background: i < step.half ? 'color-mix(in srgb, var(--primary) 14%, var(--surface2))' : 'color-mix(in srgb, var(--success, #16a34a) 14%, var(--surface2))' }}>{v}</span>)}
      </div>
      <p>Blue: lower half. Green: upper half. Every upper value is larger than every lower value.</p>
      <div aria-label="Result so far" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <strong>Result:</strong>
        {step.ans.map((v, i) => <span key={i} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface2)' }}>{v}</span>)}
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

export default function Problem1968Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
