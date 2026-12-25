import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1940',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of strictly increasing arrays (e.g. [[1,3,4],[1,4,5],[1,4,6]])',
  url: 'https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/',
  complexity: 'O(total length) time with a hash map of counts, plus a sort of the common values.',
  question: "Find the values that appear in every one of several sorted arrays, returned in sorted order.",
  approaches: [
    { name: "Count appearances", intuition: "Count how many arrays contain each value and keep values whose count equals the number of arrays.", time: "O(total)", space: "O(distinct)" },
  ],
  examples: [
    { label: 'Shared middle values', input: '[[2,4,6,8],[4,6,9],[1,4,6,10]]' },
    { label: 'No shared value', input: '[[2,5],[3,6],[1,4]]' },
    { label: 'Single value', input: '[[5,9,12]]' },
    { label: 'Identical arrays', input: '[[3,7,8],[3,7,8]]' },
    { label: 'Long run: five arrays of five', input: '[[1,5,10,12,20,31,40,44],[2,6,10,11,20,22,33,50],[3,10,14,15,19,20,21,47],[4,8,9,10,16,20,27,35],[5,10,13,20,25,26,36,49]]' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
      const values = [...new Set(run.input.arrays.flat())].sort((a, b) => a - b)
      return <>
        {run.input.arrays.map((arr, a) => <div key={a} style={{ display: 'flex', gap: 4, alignItems: 'center', opacity: step.arrayIndex >= a || step.arrayIndex < 0 ? 1 : 0.5 }}>
          <strong style={{ width: 70 }}>array {a}</strong>
          {arr.map(v => <span key={v} style={{ padding: '2px 6px', borderRadius: 4, border: '1px solid var(--border)', background: step.arrayIndex === a ? 'color-mix(in srgb, var(--primary) 18%, var(--surface2))' : 'var(--surface2)' }}>{v}</span>)}
        </div>)}
        <table aria-label="Appearance counts" style={{ borderCollapse: 'collapse', marginTop: 8 }}>
          <thead><tr><th>value</th>{values.map(v => <th key={v}>{v}</th>)}</tr></thead>
          <tbody>
            <tr><th>arrays containing it</th>{values.map(v => <td key={v} style={{ textAlign: 'center', padding: '2px 6px', border: '1px solid var(--border)', fontWeight: step.count[v] === run.input.arrays.length ? 700 : 400 }}>{step.count[v] || 0}</td>)}</tr>
          </tbody>
        </table>
        <p>A value is kept when its count equals the number of arrays ({run.input.arrays.length}).</p>
        {step.result !== undefined && <output aria-label="Common values">Common values: {JSON.stringify(step.result)}</output>}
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

export default function Problem1940Visualizer() {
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
