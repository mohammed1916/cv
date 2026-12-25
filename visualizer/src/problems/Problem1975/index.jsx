import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1975',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON square matrix (e.g. [[3,-1,2],[-4,5,0],[1,-2,6]])',
  url: 'https://leetcode.com/problems/maximum-matrix-sum/',
  complexity: 'O(n²) time to scan the matrix and O(1) extra space.',
  question: "Maximise the sum of a matrix after any number of operations that flip the signs of two adjacent entries.",
  approaches: [
    { name: "Count negatives and minimum absolute", intuition: "Sum absolute values; if the number of negatives is odd, subtract twice the smallest absolute value.", time: "O(m n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three negatives', input: '[[3,-1,2],[-4,5,0],[1,-2,6]]' },
    { label: 'Two negatives', input: '[[2,-3],[-5,4]]' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <div aria-label="Matrix" style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${run.input.matrix.length}, 56px)`, gap: 4 }}>
        {run.input.matrix.flatMap((row, r) => row.map((v, c) => {
          const current = step.cell && step.cell[0] === r && step.cell[1] === c
          const small = step.smallestAt && step.smallestAt[0] === r && step.smallestAt[1] === c
          return <div key={`${r}-${c}`} style={{ height: 48, display: 'grid', placeItems: 'center', borderRadius: 6, border: current ? '2px solid var(--primary)' : '1px solid var(--border)', background: small ? 'color-mix(in srgb, var(--primary) 22%, var(--surface2))' : v < 0 ? 'color-mix(in srgb, var(--error) 14%, var(--surface2))' : 'var(--surface2)', color: 'var(--text)' }}>{v}</div>
        }))}
      </div>
      <p>Total of absolute values: <strong>{step.total}</strong> · negatives: <strong>{step.negatives}</strong> · smallest magnitude: <strong>{step.smallest === Infinity ? '-' : step.smallest}</strong></p>
      <p>Highlighted cell: smallest magnitude so far.</p>
      {step.result !== undefined && <output aria-label="Result">Maximum sum: {step.result}</output>}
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

export default function Problem1975Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
